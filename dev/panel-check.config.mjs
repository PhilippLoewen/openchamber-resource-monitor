// The panel at the sizes it is used at, for the openchamber-extension-ui skill's check:
//
//   bun run build
//   node ~/.config/opencode/skills/openchamber-extension-ui/scripts/panel-check.mjs dev/panel-check.config.mjs <out-dir>
//
// The Work Status frame has a config of its own, status-check.config.mjs.
import { full, partial, quiet } from './panel-check.fixtures.mjs';

const ANSWERS = { full, quiet, partial };

export default {
  package: '.',
  entry: 'panel/index.html',
  surface: 'panel',
  // The first GET of the 'stop-failed' view draws the list; its Stop is refused.
  service: ({ method, path, view }) => {
    if (method === 'POST' && path === '/stop') return { status: view === 'stop-failed' ? 403 : 200, body: {} };
    if (path !== '/snapshot') return undefined;
    if (view === 'service-failed') return { status: 500, body: {} };
    return { status: 200, body: (ANSWERS[view] ?? full)() };
  },
  // What explains or warns, at the base size: the banner, the empty state, the footnote.
  // And every value: a card's caption and side value, a row's and a legend's numbers.
  prose: '.banner, .empty, .footnote, .stop-note, .chart-tip, .sub, .big, .row .cell, .group-head .cell, .legend-row .value',
  // Rows fold and unfold on these.
  main: '.disclosure',
  views: [
    { name: 'full', wait: 'Dev servers' },
    { name: 'quiet', wait: 'No dev servers right now' },
    { name: 'partial', wait: 'could not be read' },
    { name: 'service-failed', wait: 'The monitoring service stopped' },
    { name: 'job-open', steps: [{ wait: 'bun run dev' }, { click: 'bun run dev' }], wait: 'more processes, idle' },
    { name: 'stop-armed', steps: [{ wait: 'cargo test' }, { click: 'Stop: Stop cargo test' }], wait: 'cargo test --workspace?' },
    { name: 'stop-failed', steps: [{ wait: 'cargo test' }, { click: 'Stop: Stop cargo test' }, { click: 'Stop cargo test' }], wait: 'Could not stop it' },
    { name: 'group-folded', steps: [{ wait: 'cargo test' }, { click: { selector: '.group[data-key="terminals"] .gname' } }], wait: 'Dev servers' },
  ],
};
