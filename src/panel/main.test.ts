import { expect, test } from 'bun:test';
import { Window, type DOMRect, type HTMLElement } from 'happy-dom';

import { Sampler } from '../service/sampler.ts';
import type { Snapshot } from '../shared/snapshot.ts';

const snapshot = async (): Promise<Snapshot> => new Sampler({
  list: async () => [{ pid: 100, ppid: 1, name: 'OpenChamber', memory: 500_000_000, cpuSeconds: 1 }],
  commands: async () => new Map(),
  ports: async () => new Map(),
  memoryUsed: async () => 8_000_000_000,
  close: () => undefined,
}, 100, 999, {
  gpu: async () => ({
    devices: [{ index: 0, name: 'NVIDIA GPU', memoryTotal: 32_000_000_000, memoryUsed: 30_000_000_000, utilization: 4 }],
    memoryTotal: 32_000_000_000,
    memoryUsed: 30_000_000_000,
    utilization: 4,
    processes: [],
  }),
}).sample();

// Exercise the real panel and polling callback, with only the host bridge replaced.
const build = await Bun.build({
  entrypoints: ['src/panel/main.ts'],
  format: 'iife',
  target: 'browser',
  plugins: [{
    name: 'test-host',
    setup(builder) {
      builder.onResolve({ filter: /^@openchamber\/sdk(?:\/ui)?$/ }, ({ path }) => ({ path, namespace: 'test-host' }));
      builder.onLoad({ filter: /.*/, namespace: 'test-host' }, ({ path }) => ({
        contents: path.endsWith('/ui')
          ? 'export const applyHostReady = () => {};'
          : 'export class HostRequestError extends Error {} export const connectHost = () => globalThis.testHost;',
        loader: 'js',
      }));
    },
  }],
});
if (!build.success) throw new Error('Could not build the panel test');
const panel = await build.outputs[0]!.text();

test.each(['current', 'without-processes', 'without-compute-history', 'without-gpu', 'render-error', 'connection-error'] as const)('panel snapshot handling: %s', async (version) => {
  const body = await snapshot();
  // An already-running service can predate the newly loaded panel.
  if (version === 'without-processes' || version === 'without-compute-history') {
    delete (body.gpu as Partial<NonNullable<Snapshot['gpu']>>).processes;
  }
  if (version === 'without-compute-history') delete (body.history.gpu as Partial<Snapshot['history']['gpu']>).utilization;
  if (version === 'without-gpu') body.gpu = null;
  if (version === 'render-error') Object.assign(body.gpu!, { devices: null });
  body.servers.push({
    pid: 200, name: 'vite', executable: 'node', command: 'vite', ports: [8089],
    group: 'opencode', cpu: 0, memory: 1_000_000, job: null,
  });
  const window = new Window();
  try {
    const errors: unknown[][] = [];
    window.console.error = (...args: unknown[]) => { errors.push(args); };
    window.document.body.innerHTML = '<div id="root"></div>';
    const root = window.document.querySelector<HTMLElement>('#root')!;
    root.getBoundingClientRect = () => ({ width: 700 }) as DOMRect;
    Object.assign(window, {
      testHost: {
        onReady: (ready: (context: object) => void) => ready({}),
        serviceRequest: async () => {
          if (version === 'connection-error') throw new Error('Connection closed');
          return { status: 200, body: JSON.stringify(body) };
        },
      },
    });
    window.eval(panel);
    await new Promise((resolve) => setTimeout(resolve, 0));
    if (version === 'render-error' || version === 'connection-error') {
      expect(root.querySelector('.banner')!.textContent).toBe(version === 'render-error'
        ? 'The monitoring data could not be displayed.'
        : 'Could not reach the monitoring service.');
      expect(errors.length).toBe(version === 'render-error' ? 1 : 0);
      return;
    }
    expect(root.querySelector<HTMLElement>('.banner')!.hidden).toBe(true);
    expect(root.querySelector('.live')!.textContent).toContain('Live');
    expect(root.textContent).toContain('477 MB');
    expect(root.querySelectorAll('.group').length).toBeGreaterThan(0);
    expect(root.querySelector('.server')!.textContent).toContain(':8089');
    expect(errors).toEqual([]);
  } finally {
    await window.happyDOM.close();
  }
});

test.each(['render-error', 'connection-error'] as const)('panel recovers on subsequent polls after %s', async (failure) => {
  const body = await snapshot();
  const invalid = structuredClone(body);
  Object.assign(invalid.gpu!, { devices: null });
  const window = new Window();
  try {
    const errors: unknown[][] = [];
    window.console.error = (...args: unknown[]) => { errors.push(args); };
    window.document.body.innerHTML = '<div id="root"></div>';
    const root = window.document.querySelector<HTMLElement>('#root')!;
    root.getBoundingClientRect = () => ({ width: 700 }) as DOMRect;
    let tick: (() => void) | undefined;
    let requests = 0;
    Object.assign(window, {
      // Drive the real polling interval without waiting two seconds per tick.
      setInterval: (callback: () => void) => { tick = callback; return 1; },
      testHost: {
        onReady: (ready: (context: object) => void) => ready({}),
        serviceRequest: async () => {
          requests += 1;
          if (requests === 1 && failure === 'connection-error') throw new Error('Connection closed');
          return { status: 200, body: JSON.stringify(requests === 1 ? invalid : body) };
        },
      },
    });
    window.eval(panel);
    await new Promise((resolve) => setTimeout(resolve, 0));
    const banner = root.querySelector<HTMLElement>('.banner')!;
    const live = root.querySelector<HTMLElement>('.live')!;
    expect(requests).toBe(1);
    expect(banner.hidden).toBe(false);
    expect(banner.textContent).toBe(failure === 'render-error'
      ? 'The monitoring data could not be displayed.'
      : 'Could not reach the monitoring service.');
    expect(live.textContent).toBe('Paused');
    expect(root.querySelectorAll('.group .row').length).toBe(0);

    expect(tick).toBeDefined();
    tick!();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(requests).toBe(2);
    expect(banner.hidden).toBe(true);
    expect(banner.textContent).toBe('');
    expect(live.textContent).toContain('Live');
    expect(live.classList.contains('stale')).toBe(false);
    const process = root.querySelector('.group .row')!;
    expect(process.querySelector('.pname')!.textContent).toBe('Main process');
    expect(process.querySelectorAll('.cell')[1]!.textContent).toBe('477 MB');

    tick!();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(requests).toBe(3);
    expect(banner.hidden).toBe(true);
    expect(errors.length).toBe(failure === 'render-error' ? 1 : 0);
  } finally {
    await window.happyDOM.close();
  }
});
