// The Work Status frame, checked like the panel (see panel-check.config.mjs).
import { full, partial, quiet } from './panel-check.fixtures.mjs';

const ANSWERS = { full, quiet, partial };

export default {
  package: '.',
  entry: 'status/index.html',
  surface: 'status',
  service: ({ path, view }) => {
    if (path !== '/snapshot') return undefined;
    if (view === 'status-service-failed') return { status: 500, body: {} };
    return { status: 200, body: (ANSWERS[view.replace('status-', '')] ?? full)() };
  },
  // The count after the ports is a .note too, and no prose.
  prose: 'div.note',
  views: [
    { name: 'status-full', wait: 'Dev servers' },
    { name: 'status-quiet', wait: 'Memory' },
    { name: 'status-partial', wait: 'Could not read the process list' },
    { name: 'status-service-failed', wait: 'The monitoring service stopped' },
  ],
};
