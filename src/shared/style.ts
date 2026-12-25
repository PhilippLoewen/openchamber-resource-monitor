// Styles shared by both frames. Colours come from the host's --oc-* tokens,
// so light and dark themes follow the app.
export const BASE_STYLE = `
  html { font-size: 100%; }
  /* Two sizes, both from the host's root size. Text is what gets read: names, values, explanations, warnings.
     Small is for labels, counts and command lines, never below 13px, or 14px under a finger. */
  :root { --x-text: max(1rem, 14px); --x-small: max(.9375rem, 13px); }
  :root[data-pointer="coarse"] { --x-small: max(.9375rem, 14px); }
  html, body { margin: 0; background: transparent; color: var(--oc-fg); }
  body { font: var(--x-text)/1.4 var(--oc-font, system-ui, sans-serif); }
  * { box-sizing: border-box; }
  .num { font-variant-numeric: tabular-nums; }
  .muted { color: var(--oc-muted); }
  .sr-only { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  /* A sideways drag scrubs the history; an upward or downward one still scrolls the panel, and pinch still zooms. */
  .chart { position: relative; width: 100%; touch-action: pan-y pinch-zoom; }
  .chart svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
  .chart-grid { stroke: var(--oc-border); stroke-width: 1; vector-effect: non-scaling-stroke; opacity: .5; fill: none; }
  /* Out of the layout while unused: a label left at its last place would widen a frame that got narrower. */
  .chart-cursor, .chart-dot, .chart-tip { position: absolute; pointer-events: none; display: none; }
  .chart.hovering .chart-cursor, .chart.hovering .chart-dot, .chart.hovering .chart-tip { display: block; }
  .chart-cursor { top: 0; bottom: 0; left: 0; width: 1px; background: var(--oc-border); }
  .chart-dot { top: -3px; left: -3px; width: 6px; height: 6px; border-radius: 50%; box-shadow: 0 0 0 2px color-mix(in srgb, var(--oc-fg) 4%, var(--oc-bg)); }
  /* Floats like the app's dropdowns: lit top edge and hairline rings instead of a border. The frame clips,
     so only the rings and the tightest shadow. It may overhang a narrow chart and cover the text beside it. */
  .chart-tip { top: 2px; z-index: 1; padding: .071429rem .428571rem; border-radius: 4px; white-space: nowrap; font-size: var(--x-text);
    background: var(--oc-elevated); color: var(--oc-elevated-fg); font-variant-numeric: tabular-nums;
    box-shadow: inset 0 1px 0 0 rgb(255 255 255 / .8), inset 0 0 0 1px rgb(0 0 0 / .04), 0 0 0 1px rgb(0 0 0 / .1), 0 1px 2px -.5px rgb(0 0 0 / .08); }
  [data-oc-theme="dark"] .chart-tip { box-shadow: inset 0 1px 0 0 rgb(255 255 255 / .06), inset 0 0 0 1px rgb(255 255 255 / .08),
    0 0 0 1px rgb(0 0 0 / .36), 0 1px 1px -.5px rgb(0 0 0 / .22); }
  .port { display: inline-flex; align-items: center; min-height: 1.428571rem; padding: 0 .428571rem; border: 0; border-radius: 4px; font: var(--x-small) var(--oc-mono); cursor: pointer;
    background: color-mix(in srgb, var(--oc-primary) 14%, transparent); color: var(--oc-primary-text, var(--oc-primary)); }
  button.port:focus-visible { background: color-mix(in srgb, var(--oc-primary) 24%, transparent); }
  /* A tap leaves :hover stuck on touch screens, so only a real hover tints. */
  @media (hover: hover) { button.port:hover { background: color-mix(in srgb, var(--oc-primary) 24%, transparent); } }
  /* Where localhost is the phone, a port is a label, not a link. */
  .port.static { cursor: default; background: color-mix(in srgb, var(--oc-fg) 6%, transparent); color: var(--oc-muted); }
  [data-pointer="coarse"] button.port { min-height: max(2.571429rem, 36px); padding: 0 .714286rem; }
  .chart:focus-visible, .disclosure:focus-visible, .stop:focus-visible, .port:focus-visible { outline: 2px solid var(--oc-primary); outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) {
    .gname::before, .title-line::before { transition: none !important; }
  }
  @media (prefers-reduced-transparency: reduce) {
    .chart-tip { background: var(--oc-bg); color: var(--oc-fg); }
  }
  @media (prefers-contrast: more) {
    .card, .banner, .chart-tip { outline: 1px solid var(--oc-fg); }
    .muted, .label, .sub, .quiet, .stop, .footnote, .pdetail, .pextra { color: var(--oc-fg) !important; }
  }
`;

export const PANEL_STYLE = `
  html, body { min-height: 100%; }
  html { overflow-y: auto; }
  /* On a notched phone the last line stays above the home indicator; elsewhere the inset is 0. */
  #root { display: flex; flex-direction: column; gap: 1rem; padding: .857143rem .857143rem calc(1.428571rem + var(--safe-bottom, 0px)); }
  .head { display: flex; align-items: flex-start; gap: 8px; }
  .head .titles { min-width: 0; flex: 1; }
  .host-name { font-size: 1.071429rem; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .host-meta { color: var(--oc-muted); font-size: var(--x-small); }
  .nowrap { white-space: nowrap; }
  .host-meta .nowrap { display: inline-block; max-width: 100%; overflow: hidden; text-overflow: ellipsis; vertical-align: bottom; }
  .live { display: inline-flex; align-items: center; gap: .428571rem; color: var(--oc-muted); font-size: var(--x-small); white-space: nowrap; padding-top: 2px; }
  .live::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: var(--oc-success); }
  .live.stale::before { background: var(--oc-muted); }
  /* CPU and Memory share the first row; the GPU takes the full second row, where the process list earns its width. */
  .grid { display: flex; flex-wrap: wrap; gap: .714286rem; }
  .grid > .card { flex: 1 1 9rem; }
  .grid > .wide { flex-basis: 100%; }
  /* Cards are flat and set apart by tone, like the app's tiles: no border. */
  .card { min-width: 0; display: flex; flex-direction: column; gap: .571429rem; padding: .857143rem;
    border-radius: var(--oc-radius); background: color-mix(in srgb, var(--oc-fg) 4%, transparent); }
  /* One line whatever the width, so gauges side by side keep their values and charts level. */
  .card-top { display: flex; align-items: baseline; gap: .571429rem; white-space: nowrap; }
  .card-top > :first-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  /* Three heading levels: a card's label (small, muted) < a group's heading < a section's title. */
  .label { font-size: var(--x-small); font-weight: 600; color: var(--oc-muted); }
  .section-title { margin: 0; font-size: 1.142857rem; font-weight: 650; line-height: 1.3; color: var(--oc-fg); }
  .big { font-size: 1.571429rem; font-weight: 600; line-height: 1.1; letter-spacing: -.01em; }
  .card-top .grow { flex: 1; }
  /* Captions and side values are read, so they are muted at the size of text. */
  .sub { color: var(--oc-muted); }
  /* A track inside a card is the next tone step; segments part by a 1px gap. */
  .stack { display: flex; gap: 1px; height: 8px; border-radius: 4px; overflow: hidden; background: color-mix(in srgb, var(--oc-fg) 8%, transparent); }
  .stack > span { height: 100%; }
  .legend { display: flex; flex-direction: column; gap: 4px; }
  .legend-row { display: grid; grid-template-columns: 10px minmax(0, 1fr) auto auto; align-items: center; gap: 8px; }
  .legend-row .swatch { width: 8px; height: 8px; border-radius: 2px; }
  .legend-row .name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .legend-row .value { text-align: right; min-width: 4rem; }
  /* A process row: no swatch, one value instead of two, and its share of the card's memory underneath. */
  .legend-row.proc { grid-template-columns: minmax(0, 1fr) auto; row-gap: 3px; }
  .legend-row.proc .owner { display: inline-flex; align-items: center; gap: 4px; margin-left: .571429rem; color: var(--oc-muted); font-size: var(--x-small); }
  .share { grid-column: 1 / -1; height: 3px; border-radius: 2px; overflow: hidden; background: color-mix(in srgb, var(--oc-fg) 8%, transparent); }
  .share > span { display: block; height: 100%; border-radius: 2px; }
  /* The GPU card spans the grid; its two gauges sit side by side and stack when narrow. */
  .halves { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 10.714286rem), 1fr)); gap: .571429rem 1.142857rem; }
  .gauge { min-width: 0; display: flex; flex-direction: column; gap: 6px; }
  .device { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .pressure { color: var(--oc-warning-text, var(--oc-warning)); font-weight: 600; }
  .section { display: flex; flex-direction: column; gap: 6px; }
  .section-head { display: flex; align-items: baseline; gap: 8px; padding: .285714rem 2px 0; }
  .section-head .grow { flex: 1; }
  .empty { color: var(--oc-muted); padding: 6px 2px; }
  .origin { display: inline-block; margin-right: .428571rem; font: var(--x-small)/1.3 var(--oc-font); padding: 0 .357143rem; border-radius: 4px; background: color-mix(in srgb, var(--oc-fg) 6%, transparent); color: var(--oc-muted); }
  /* A server's ports wrap within its name cell rather than push into the action column. */
  .ports-line { flex-wrap: wrap; row-gap: 3px; }
  .port-set { flex: none; max-width: 100%; display: inline-flex; flex-wrap: wrap; gap: 4px; }
  .ports-line .pname.strong { max-width: 100%; }
  /* Lists sit on the panel itself, grouped by space: lines only under the column header and between groups. */
  .list { display: flex; flex-direction: column; }
  .cols, .row, .group-head { display: grid; grid-template-columns: minmax(0, 1fr) auto 4rem 5.142857rem; align-items: center; column-gap: .571429rem; }
  /* In a narrow rail the numbers give up their slack so names and ports keep room beside Stop. */
  @media (max-width: 340px) {
    .cols, .row, .group-head { grid-template-columns: minmax(0, 1fr) auto 3.285714rem 4.285714rem; column-gap: .428571rem; }
    /* The process counts are in the Processes list below; the footprint legend keeps just the names. */
    .legend-count { display: none; }
    .legend-row .value { min-width: 3rem; }
  }
  .action { display: flex; align-items: center; justify-content: flex-end; }
  .action:empty { display: block; }
  .cols { padding: 0 2px 4px; color: var(--oc-muted); font-size: var(--x-small); border-bottom: 1px solid var(--oc-border); }
  .cell { text-align: right; white-space: nowrap; }
  .quiet { color: var(--oc-muted); }
  /* Three levels, told apart by size, weight and indent rather than boxes:
     group heading, rows on a rail in the group's colour, unfolded members deeper and quieter. */
  .row { padding: 7px 2px; }
  .group { display: flex; flex-direction: column; padding: 4px 0 10px; border-bottom: 1px solid var(--oc-border); }
  .group-head { padding: .857143rem 2px .428571rem; }
  .group-head .cell { font-weight: 600; }
  .group > .row, .group > .job-wrap { margin-left: 4px; padding-left: 12px;
    border-left: 2px solid color-mix(in srgb, var(--group-color, var(--oc-border)) 40%, transparent); }
  .group > .row { padding-top: 5px; padding-bottom: 5px; }
  .group > .job-wrap > .row { padding: 5px 2px; }
  /* Full strength is for group totals; every row's numbers sit a step back. */
  .row .cell { color: color-mix(in srgb, var(--oc-fg) 80%, transparent); }
  .row .cell.quiet { color: var(--oc-muted); }
  .gname { display: flex; align-items: center; gap: 6px; min-width: 0; }
  .gname b { font-weight: 650; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .count { color: var(--oc-muted); font-weight: 400; }
  .dot { flex: none; width: 6px; height: 6px; border-radius: 50%; }
  .who { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
  .title-line { display: flex; align-items: center; gap: 6px; min-width: 0; }
  .pname { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
  .pname.strong { font-weight: 600; flex: none; max-width: 50%; }
  .pdetail { color: var(--oc-muted); font: var(--x-small)/1.35 var(--oc-mono); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .disclosure { border: 0; padding: .285714rem .142857rem; margin: -.285714rem -.142857rem; background: none;
    color: inherit; font: inherit; text-align: left; cursor: pointer; border-radius: 4px; min-height: 1.714286rem; }
  .disclosure:active { background: var(--oc-hover); }
  .group-head.foldable .gname::before { content: ''; flex: none; width: 0; height: 0; margin-right: 1px;
    border-left: 4px solid var(--oc-muted); border-top: 3.5px solid transparent; border-bottom: 3.5px solid transparent; transition: transform .15s ease; }
  .group-head.foldable.open .gname::before { transform: rotate(90deg); }
  .disclosure:focus-visible { background: var(--oc-hover); }
  .job.foldable .title-line::before { content: ''; flex: none; width: 0; height: 0; margin: 0 2px 0 1px;
    border-left: 4px solid var(--oc-muted); border-top: 3.5px solid transparent; border-bottom: 3.5px solid transparent; transition: transform .15s ease; }
  .job.foldable.open .title-line::before { transform: rotate(90deg); }
  .job-wrap.open .pdetail { white-space: normal; overflow-wrap: anywhere; }
  .pdetail { user-select: text; }
  /* A tooltip's text, shown in the row after a tap; an unfolded job shows it on a touch screen. */
  .pextra { display: none; grid-column: 1 / -1; margin-top: 2px; color: var(--oc-muted); font: var(--x-small)/1.35 var(--oc-mono);
    white-space: pre-wrap; overflow-wrap: anywhere; user-select: text; }
  .revealed .pextra, [data-pointer="coarse"] .job.open .pextra { display: block; }
  .revealed .pdetail { white-space: normal; overflow-wrap: anywhere; }
  .members { display: flex; flex-direction: column; padding: 0 0 6px 16px; }
  .row.member { padding: 3px 2px; }
  .row.member .pname { color: var(--oc-muted); }
  .group .row.member .cell { color: var(--oc-muted); }
  .more { color: var(--oc-muted); padding: 2px 2px 4px; font-size: var(--x-small); }
  /* Stop is a quiet, borderless button: a faint tint marks it as one, it turns to the error colour
     on hover, and asks once before acting. */
  .stop { flex: none; min-height: 1.714286rem; min-width: 1.714286rem; max-width: 7rem; padding: .142857rem .285714rem;
    border: 0; border-radius: 4px; background: color-mix(in srgb, var(--oc-fg) 6%, transparent);
    font: var(--x-small)/1.4 var(--oc-font); color: color-mix(in srgb, var(--oc-fg) 75%, transparent); cursor: pointer; overflow-wrap: anywhere; }
  .stop:focus-visible, .stop.armed { color: var(--oc-error-text, var(--oc-error)); background: color-mix(in srgb, var(--oc-error) 10%, transparent); }
  @media (hover: hover) { .stop:hover { color: var(--oc-error-text, var(--oc-error)); background: color-mix(in srgb, var(--oc-error) 10%, transparent); } }
  /* Finger-sized targets: 44px for what folds a row and for a row that opens on a tap, 36px for the small buttons. */
  [data-pointer="coarse"] .stop { min-height: max(2.571429rem, 36px); min-width: max(2.571429rem, 36px); padding: .285714rem .571429rem; }
  [data-pointer="coarse"] .disclosure { min-height: 44px; }
  /* A job's two lines sit in the middle of the taller button; a group's name stays at the left. */
  [data-pointer="coarse"] .who.disclosure { justify-content: center; }
  [data-pointer="coarse"] .row { min-height: 44px; }
  .stop.armed { font-weight: 600; }
  /* The whole question, or that the stop failed, on a line of its own that ends at the button. */
  .stop-note { grid-column: 1 / -1; margin-top: 2px; text-align: right; overflow-wrap: anywhere; font-weight: 400;
    color: var(--oc-error-text, var(--oc-error)); }
  .stop:disabled { cursor: default; opacity: .6; }
  .stop:active:not(:disabled) { background: color-mix(in srgb, var(--oc-error) 16%, transparent); }
  /* The tint says warning or error; no border. */
  .banner { padding: 8px 12px; border-radius: var(--oc-radius);
    background: color-mix(in srgb, var(--oc-warning) 10%, transparent); color: var(--oc-warning-text, var(--oc-fg)); }
  .banner.error { background: color-mix(in srgb, var(--oc-error) 10%, transparent);
    color: var(--oc-error-text, var(--oc-fg)); }
  .footnote { color: var(--oc-muted); padding: 0 2px; }
  [hidden] { display: none !important; }
`;

export const STATUS_STYLE = `
  /* The host sizes the frame to the content; only the height in between is cut, never the width. */
  html { overflow-y: hidden; }
  /* Lines share the root's columns, so every meter starts and ends at the same x. */
  #root { display: grid; grid-template-columns: max-content minmax(0, 1fr) auto; gap: 6px .571429rem; padding: 2px 0 4px; }
  #root > * { grid-column: 1 / -1; }
  .line { display: grid; grid-template-columns: subgrid; align-items: center; min-height: 1.285714rem; }
  .line .what { color: var(--oc-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .line .value { text-align: right; white-space: nowrap; }
  .meter { position: relative; height: 4px; border-radius: 2px; background: color-mix(in srgb, var(--oc-fg) 8%, transparent); overflow: hidden; }
  .meter > span { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 2px; }
  /* Video memory and compute share the height of one meter. */
  .meters { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .meters > .meter { height: 3px; }
  .meters > .meter + .meter > span { opacity: .55; }
  .ports { grid-column: 2 / -1; display: flex; flex-wrap: wrap; align-items: center; gap: 4px; min-width: 0; }
  .note { color: var(--oc-muted); }
  .note.error { color: var(--oc-error-text, var(--oc-fg)); }
  [hidden] { display: none !important; }
`;
