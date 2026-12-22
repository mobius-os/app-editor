// Quiet, precise styling: neutral glyphs and selections, faint dividers and
// aligned columns. The accent colour appears only on keyboard focus.
export const CSS = `
.fx-root, .fx-root *, .fx-root *::before, .fx-root *::after { box-sizing: border-box; }

.fx-root {
  --fx-line: color-mix(in srgb, var(--border) 70%, transparent);
  --fx-fill: color-mix(in srgb, var(--text) 5%, transparent);
  --fx-fill-strong: color-mix(in srgb, var(--text) 8%, transparent);
  --fx-dim: color-mix(in srgb, var(--muted) 72%, transparent); /* decorative glyphs only */
  width: 100%; height: 100%; min-height: 0; overflow: hidden;
  display: flex; flex-direction: column;
  background: var(--bg); color: var(--text); font-family: var(--font);
  -webkit-font-smoothing: antialiased;
}

.fx-root button, .fx-root input { font: inherit; color: inherit; }
.fx-root button { -webkit-tap-highlight-color: transparent; }
.fx-root :where(button, input):focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.fx-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }

/* Header: app mark, title, folder path, filter, refresh. */
.fx-header {
  flex: 0 0 auto; min-height: 52px; display: flex; align-items: center; gap: 10px;
  padding: max(8px, env(safe-area-inset-top)) 12px 8px 16px;
  border-bottom: 1px solid var(--fx-line);
}
.fx-brand { flex: 0 0 auto; display: inline-flex; align-items: center; gap: 10px; }
.fx-brand img { width: 26px; height: 26px; display: block; }
.fx-brand-fallback { width: 26px; height: 26px; display: inline-flex; align-items: center; justify-content: center; color: var(--muted); }
.fx-brand h1 { margin: 0; font-size: 15px; font-weight: 650; letter-spacing: -0.01em; }
.fx-header-crumbs { min-width: 0; margin-left: 6px; display: flex; }
.fx-header-spacer { flex: 1; }
.fx-icon-button, .fx-preview-back {
  width: 34px; height: 34px; flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center;
  border: 0; border-radius: 8px; background: transparent; color: var(--muted); cursor: pointer;
}
@media (hover:hover) { .fx-icon-button:hover, .fx-preview-back:hover { color: var(--text); background: var(--fx-fill); } }
.fx-icon-button:active, .fx-preview-back:active { transform: scale(.96); }

/* Scrolling rows clip overflow, so they get room for the 2px focus ring. */
.fx-crumbs { min-width: 0; display: flex; align-items: center; overflow-x: auto; scrollbar-width: none; padding: 4px; margin: -4px; }
.fx-crumbs::-webkit-scrollbar { display: none; }
.fx-crumb-part { flex: 0 0 auto; display: inline-flex; align-items: center; color: var(--muted); }
.fx-crumb-part svg { color: var(--fx-dim); }
.fx-crumb-part button { min-height: 28px; padding: 3px 6px; border: 0; border-radius: 6px; background: transparent; cursor: pointer; font-size: 13px; white-space: nowrap; color: var(--muted); }
.fx-crumb-part button.is-current { color: var(--text); font-weight: 560; cursor: default; }
@media (hover:hover) { .fx-crumb-part button:not(.is-current):hover { color: var(--text); background: var(--fx-fill); } }

.fx-search {
  height: 32px; display: flex; align-items: center; gap: 8px; padding: 0 8px 0 10px;
  border-radius: 8px; background: var(--fx-fill); color: var(--muted);
}
.fx-search-header { width: min(260px, 28vw); }
.fx-search:focus-within { background: var(--fx-fill-strong); color: var(--muted); }
.fx-search input { min-width: 0; flex: 1; height: 100%; padding: 0; border: 0; outline: 0; background: transparent; color: var(--text); font-size: 13px; }
.fx-root .fx-search input:focus-visible { outline: none; }
.fx-search:has(input:focus-visible) { outline: 2px solid var(--accent); outline-offset: 1px; }
.fx-search input::placeholder { color: var(--muted); }
.fx-search kbd { flex: 0 0 auto; padding: 0 5px; border: 1px solid var(--fx-line); border-radius: 4px; font: 11px/16px var(--font); color: var(--muted); }
.fx-search button { width: 24px; height: 24px; border: 0; border-radius: 6px; display: inline-flex; align-items: center; justify-content: center; background: transparent; color: var(--muted); cursor: pointer; }

/* Three panes: locations, list, preview. */
.fx-body { flex: 1; min-height: 0; display: grid; grid-template-columns: 196px minmax(340px, 1fr) minmax(0, 1.1fr); }

.fx-locations { min-width: 0; padding: 10px 8px; border-right: 1px solid var(--fx-line); }
.fx-section-label { margin: 8px 10px 6px; color: var(--muted); font-size: 12px; font-weight: 560; }
.fx-location {
  width: 100%; min-height: 34px; padding: 0 10px; border: 0; border-radius: 8px;
  display: flex; align-items: center; gap: 10px; background: transparent; color: var(--muted); cursor: pointer;
  text-align: left; font-size: 13.5px; font-weight: 500;
}
.fx-location svg { flex: 0 0 auto; }
.fx-location.is-active { color: var(--text); background: var(--fx-fill-strong); }
@media (hover:hover) { .fx-location:not(.is-active):hover { color: var(--text); background: var(--fx-fill); } }

.fx-browser { min-width: 0; min-height: 0; display: flex; flex-direction: column; border-right: 1px solid var(--fx-line); }
.fx-mobile-tools { display: none; }

.fx-columns, .fx-row { display: grid; grid-template-columns: minmax(0, 1fr) 76px 84px 15px; align-items: center; gap: 12px; }
.fx-columns { flex: 0 0 auto; height: 32px; padding: 0 16px 0 18px; border-bottom: 1px solid var(--fx-line); color: var(--muted); font-size: 11.5px; font-weight: 560; }
.fx-columns span:nth-child(2), .fx-columns span:nth-child(3) { text-align: right; }

.fx-list-scroll { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: none; }
.fx-list-scroll::-webkit-scrollbar { display: none; }
.fx-list { padding: 4px 6px 10px; }
.fx-row {
  width: 100%; min-height: 34px; padding: 0 10px 0 12px; border: 0; border-radius: 7px;
  background: transparent; color: var(--text); cursor: pointer; text-align: left; font-size: 13.5px;
}
@media (hover:hover) { .fx-row:hover { background: var(--fx-fill); } }
.fx-row.is-selected { background: var(--fx-fill-strong); }
.fx-row-name { min-width: 0; display: flex; align-items: center; gap: 10px; }
.fx-entry-icon { flex: 0 0 auto; display: inline-flex; color: var(--muted); }
.fx-row-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fx-row-size, .fx-row-date { overflow: hidden; white-space: nowrap; text-align: right; color: var(--muted); font-size: 12.5px; font-variant-numeric: tabular-nums; }
.fx-chevron { color: var(--fx-dim); }
.fx-browser-foot { flex: 0 0 auto; min-height: 30px; padding: 7px 18px calc(7px + env(safe-area-inset-bottom)); border-top: 1px solid var(--fx-line); color: var(--muted); font-size: 11.5px; }

.fx-state { min-height: 180px; padding: 28px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; color: var(--muted); text-align: center; font-size: 13px; }
.fx-state svg { color: var(--fx-dim); }
.fx-state strong { color: var(--text); font-size: 14px; font-weight: 600; }
.fx-state span { max-width: 32ch; font-size: 12.5px; line-height: 1.45; }
.fx-state button { min-height: 34px; margin-top: 6px; padding: 0 14px; border: 0; border-radius: 8px; background: var(--fx-fill-strong); color: var(--text); cursor: pointer; font-size: 13px; font-weight: 560; }
.fx-state.is-error svg { color: var(--danger, #c94141); }
.fx-spinner { width: 18px; height: 18px; border-radius: 50%; border: 2px solid var(--fx-line); border-top-color: var(--muted); animation: fx-spin .8s linear infinite; }
@keyframes fx-spin { to { transform: rotate(360deg); } }

/* Preview */
.fx-preview { min-width: 0; min-height: 0; display: flex; flex-direction: column; }
.fx-preview-empty { flex: 1; padding: 32px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; text-align: center; color: var(--fx-dim); }
.fx-preview-empty strong { margin-top: 6px; color: var(--text); font-size: 14px; font-weight: 600; }
.fx-preview-empty p { margin: 0; color: var(--muted); font-size: 12.5px; }
.fx-preview-head { flex: 0 0 auto; min-height: 56px; padding: 8px 12px 8px 20px; display: flex; align-items: center; gap: 10px; border-bottom: 1px solid var(--fx-line); }
.fx-preview-back { display: none; }
.fx-preview-title { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 3px; }
.fx-preview-title strong, .fx-preview-title span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fx-preview-title strong { font-size: 14px; font-weight: 620; }
.fx-preview-title span { color: var(--muted); font-size: 12px; }
.fx-download { min-height: 32px; padding: 0 12px; flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; gap: 7px; border: 0; border-radius: 8px; background: var(--fx-fill-strong); color: var(--text); cursor: pointer; font-size: 12.5px; font-weight: 560; }
@media (hover:hover) { .fx-download:hover { background: color-mix(in srgb, var(--text) 12%, transparent); } }
.fx-preview-body { flex: 1; min-height: 0; overflow: hidden; position: relative; display: flex; flex-direction: column; }
.fx-text-preview { flex: 1; min-height: 0; display: flex; align-items: flex-start; overflow: auto; font-family: var(--mono, ui-monospace, monospace); font-size: 12.5px; line-height: 1.7; tab-size: 2; scrollbar-width: thin; scrollbar-color: color-mix(in srgb, var(--muted) 40%, transparent) transparent; }
.fx-text-preview pre { margin: 0; padding: 16px 0 40px; white-space: pre; font: inherit; }
.fx-text-preview .fx-gutter { position: sticky; left: 0; z-index: 1; flex: 0 0 auto; min-width: 52px; padding-left: 12px; padding-right: 16px; text-align: right; color: var(--muted); background: var(--bg); user-select: none; }
.fx-text-preview .fx-text { flex: 1 0 auto; padding-right: 24px; color: var(--text); }
.fx-preview-notice { flex: 0 0 auto; padding: 8px 20px; border-bottom: 1px solid var(--fx-line); color: var(--muted); font-size: 12px; }
.fx-media-preview { flex: 1; min-height: 0; padding: 24px; display: flex; align-items: center; justify-content: center; overflow: auto; }
.fx-media-preview img, .fx-media-preview video { display: block; max-width: 100%; max-height: 100%; border-radius: 8px; object-fit: contain; }
.fx-media-preview audio { width: min(480px, 100%); }
.fx-pdf-preview { flex: 1; width: 100%; border: 0; background: var(--surface); }

/* Narrower: drop the locations rail for location pills above the list. */
@media (max-width: 959px) {
  .fx-body { grid-template-columns: minmax(300px, 380px) minmax(0, 1fr); }
  .fx-locations { display: none; }
  .fx-mobile-tools { flex: 0 0 auto; display: flex; flex-direction: column; gap: 8px; padding: 10px 10px 10px; border-bottom: 1px solid var(--fx-line); }
  .fx-mobile-locations { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; padding: 4px; margin: -4px; }
  .fx-mobile-locations::-webkit-scrollbar { display: none; }
  .fx-mobile-locations button { min-height: 32px; padding: 0 12px; flex: 0 0 auto; border: 0; border-radius: 999px; background: var(--fx-fill); color: var(--muted); cursor: pointer; font-size: 12.5px; font-weight: 500; }
  .fx-mobile-locations button.is-active { color: var(--text); background: var(--fx-fill-strong); font-weight: 600; }
  .fx-header-crumbs, .fx-search-header { display: none; }
  .fx-columns { display: none; }
  .fx-row { grid-template-columns: minmax(0, 1fr) auto 15px; min-height: 40px; }
  .fx-row-size { display: none; }
}

@media (max-width: 759px) {
  .fx-header { padding-left: 14px; padding-right: 8px; }
  .fx-body { display: block; position: relative; }
  .fx-browser, .fx-preview { position: absolute; inset: 0; border: 0; }
  .fx-preview { display: none; }
  .fx-root.has-selection .fx-browser { display: none; }
  .fx-root.has-selection .fx-preview { display: flex; }
  .fx-list { padding: 4px 6px 14px; }
  .fx-row { min-height: 48px; font-size: 14px; }
  .fx-preview-head { padding: 6px 8px; }
  .fx-preview-back { display: inline-flex; width: 40px; height: 40px; }
  .fx-download { width: 40px; height: 40px; padding: 0; }
  .fx-download span { display: none; }
  .fx-text-preview { font-size: 12.5px; }
  .fx-media-preview { padding: 16px; }
}

@media (pointer: coarse) {
  .fx-crumb-part button { min-height: 44px; min-width: 44px; padding: 0 8px; }
  .fx-search { height: 44px; }
  .fx-search kbd { display: none; }
  .fx-search button { width: 40px; height: 40px; margin-right: -6px; }
  .fx-mobile-locations button { min-height: 40px; padding: 0 14px; }
  .fx-row { min-height: 48px; }
  .fx-icon-button { width: 44px; height: 44px; }
  .fx-location { min-height: 44px; }
  .fx-download { min-height: 40px; }
}

@media (prefers-reduced-motion: reduce) {
  .fx-spinner { animation: none; }
  .fx-root * { scroll-behavior: auto !important; transition-duration: 0s !important; }
}
`
