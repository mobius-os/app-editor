import test from 'node:test'
import assert from 'node:assert/strict'
import { DIRECTORY_ENTRY_LIMIT } from '../constants.js'
import {
  configureFilesystemToken,
  listDirectory,
  readText,
  readTextHead,
} from '../storage.js'

test('filesystem reads require the app-scoped token before making a request', async () => {
  const originalFetch = globalThis.fetch
  let called = false
  globalThis.fetch = async () => { called = true; throw new Error('unexpected fetch') }
  configureFilesystemToken('')
  try {
    await assert.rejects(readText('shared/example.txt'), (error) => error.status === 401)
    assert.equal(called, false)
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('directory reads follow bounded pagination and preserve redaction evidence', async () => {
  const originalFetch = globalThis.fetch
  const requests = []
  globalThis.fetch = async (url, init) => {
    requests.push({ url: String(url), authorization: init.headers.Authorization })
    const page = requests.length === 1
      ? { entries: [{ name: 'one', type: 'directory', path: './apps/one' }], redacted: ['.secret'], next_cursor: 'next' }
      : { entries: [{ name: 'two.txt', type: 'file', path: 'apps/two.txt' }], redacted: [], next_cursor: null }
    return new Response(JSON.stringify(page), { status: 200, headers: { 'content-type': 'application/json' } })
  }
  configureFilesystemToken('scoped-token')
  try {
    const result = await listDirectory('apps')
    assert.deepEqual(result.entries.map((entry) => entry.path), ['apps/one', 'apps/two.txt'])
    assert.deepEqual(result.redacted, ['.secret'])
    assert.equal(result.truncated, false)
    assert.equal(requests.length, 2)
    assert.match(requests[1].url, /cursor=next/)
    assert.deepEqual(requests.map((request) => request.authorization), ['Bearer scoped-token', 'Bearer scoped-token'])
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('large-text previews expose the server truncation contract', async () => {
  const originalFetch = globalThis.fetch
  globalThis.fetch = async (url) => {
    assert.match(String(url), /head=1/)
    return new Response('beginning', {
      status: 200,
      headers: { 'X-Mobius-Total-Size': '9000', 'X-Mobius-Truncated': '1' },
    })
  }
  configureFilesystemToken('scoped-token')
  try {
    assert.deepEqual(await readTextHead('shared/large.txt'), {
      text: 'beginning', total: 9000, truncated: true,
    })
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('a missing page of entries cannot look like the end of a directory', async t => {
  configureFilesystemToken('fixture')
  let calls = 0
  t.mock.method(globalThis, 'fetch', async () => Response.json(++calls === 1
    ? { entries: [{ name: 'first' }], next_cursor: 'more' }
    : {}))
  await assert.rejects(listDirectory('apps'), /directory/i)
})

test('a cursor cycle stops before repeating a directory page', async t => {
  configureFilesystemToken('fixture')
  let calls = 0
  t.mock.method(globalThis, 'fetch', async () => Response.json({
    entries: [], next_cursor: ++calls === 2 ? 'b' : 'a',
  }))
  await assert.rejects(listDirectory('apps'), /cursor/i)
  assert.equal(calls, 3)
})

test('the entry limit still reports truncation when the final page crosses it', async t => {
  configureFilesystemToken('fixture')
  let remaining = DIRECTORY_ENTRY_LIMIT + 1
  t.mock.method(globalThis, 'fetch', async () => {
    const size = Math.min(199, remaining)
    const entries = Array.from({ length: size }, (_, i) => ({ name: 'file-' + (remaining - i) }))
    remaining -= size
    return Response.json({ entries, next_cursor: remaining ? String(remaining) : null })
  })
  const result = await listDirectory('apps')
  assert.equal(result.entries.length, DIRECTORY_ENTRY_LIMIT)
  assert.equal(result.entries.at(-1).name, 'file-2')
  assert.equal(result.truncated, true)
})
