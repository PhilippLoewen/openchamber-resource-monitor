// Runs under the app's own Node runtime, on 127.0.0.1, reachable only through
// OpenChamber's proxy. `/snapshot` reads; `/status` is the same reading as the
// Work Status section OpenChamber draws (status-view.ts); `/stop` ends a dev
// server or what runs in the terminal, and decides itself what that may
// include (stop.ts).
//
// Sampling runs for the whole life of the service, whether a panel looks at
// it or not, so a panel opens on the history the service has kept. The
// service is a child of the app, so it stops when OpenChamber stops.
import http from 'node:http';

import { SAMPLE_INTERVAL_MS, Sampler } from './sampler.ts';
import { createGpuSource } from './gpu.ts';
import { createProcessSource } from './sources.ts';
import { statusView } from './status-view.ts';
import { parseStopTarget } from './stop.ts';
import type { Snapshot } from '../shared/snapshot.ts';

const port = Number(process.env.OPENCHAMBER_SERVICE_PORT);
const token = process.env.OPENCHAMBER_SERVICE_TOKEN ?? '';
if (!port || !token) {
  console.error('OPENCHAMBER_SERVICE_PORT and OPENCHAMBER_SERVICE_TOKEN are required');
  process.exit(1);
}

/** The second sample of a cold start: CPU needs two readings to be a number. */
const WARM_UP_MS = 700;

const source = createProcessSource();
const gpuSource = createGpuSource();
// OpenChamber started this service, so its parent is the app: the Electron
// main process on desktop, the server process for `openchamber serve`.
const sampler = new Sampler(source, process.ppid, process.pid, gpuSource);

let latest: Snapshot | null = null;
let timer: ReturnType<typeof setTimeout> | null = null;

const schedule = (): void => {
  timer = setTimeout(() => { void tick(); }, SAMPLE_INTERVAL_MS);
};

const tick = async (): Promise<void> => {
  timer = null;
  try {
    latest = await sampler.sample();
  } catch {
    // Keep the previous snapshot; the next tick tries again.
  }
  schedule();
};

/**
 * The warm-up: two readings a beat apart, so the first snapshot a panel
 * fetches already carries CPU numbers. It never rejects; a failed reading is
 * swallowed and the loop starts regardless.
 */
const warming: Promise<void> = (async () => {
  try {
    latest = await sampler.sample();
    await new Promise((resolve) => setTimeout(resolve, WARM_UP_MS));
    latest = await sampler.sample();
  } catch {
    // A failed warm-up sample costs nothing: the loop retries from its first tick.
  }
  schedule();
})();

const json = (res: http.ServerResponse, status: number, body: unknown): void => {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
};

const server = http.createServer((req, res) => {
  if (req.headers.authorization !== `Bearer ${token}`) {
    json(res, 401, { error: 'unauthorized' });
    return;
  }
  const url = new URL(req.url ?? '/', 'http://127.0.0.1');
  if (url.pathname === '/health') {
    json(res, 200, { ok: true });
    return;
  }
  if (req.method === 'POST' && url.pathname === '/stop') {
    let body = '';
    req.on('data', (chunk: Buffer) => {
      body += chunk.toString('utf8');
    });
    req.on('end', () => {
      let target;
      try {
        target = parseStopTarget(JSON.parse(body));
      } catch {
        target = null;
      }
      if (!target) {
        json(res, 400, { error: 'bad-request' });
        return;
      }
      sampler.stop(target).then(
        (result) => (result ? json(res, 200, result) : json(res, 404, { error: 'not-stoppable' })),
        () => json(res, 500, { error: 'stop-failed' }),
      );
    });
    return;
  }
  // `/snapshot` feeds the panel and the section's frame; `/status` is the
  // section OpenChamber draws itself.
  const view = url.pathname === '/status';
  if (req.method !== 'GET' || (url.pathname !== '/snapshot' && !view)) {
    json(res, 404, { error: 'not-found' });
    return;
  }
  // A request that lands during the warm-up waits for it to settle. The answer
  // is 200 once a sample exists, 503 until then; the warm-up never rejects.
  const locale = url.searchParams.get('locale') ?? 'en';
  warming.then(() => {
    if (!latest) {
      json(res, 503, { error: 'no-sample' });
      return;
    }
    json(res, 200, view ? statusView(latest, locale) : latest);
  }).catch(() => json(res, 500, { error: 'sample-failed' }));
});

const shutdown = (): void => {
  if (timer) clearTimeout(timer);
  source.close();
  server.close();
  process.exit(0);
};
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

server.listen(port, '127.0.0.1');
