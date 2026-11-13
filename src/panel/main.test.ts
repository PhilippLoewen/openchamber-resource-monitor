import { expect, test } from 'bun:test';
import { Window, type DOMRect, type HTMLElement } from 'happy-dom';

import { Sampler } from '../service/sampler.ts';
import type { Job, Snapshot } from '../shared/snapshot.ts';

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

test('polling preserves disclosure focus, stop confirmation and pending requests', async () => {
  const body = await snapshot();
  const job: Job = {
    pid: 200, name: 'bun', title: 'bun run dev', command: 'bun run dev', cpu: 2, memory: 1_000_000,
    ports: [8089], count: 2,
    members: [{ pid: 201, ppid: 200, name: 'node', label: 'vite', command: 'vite', cpu: 2, memory: 1_000_000, ports: [8089] }],
  };
  body.app.groups.push({ id: 'terminals', cpu: 2, memory: job.memory, count: 2, processes: [], jobs: [job] });
  // The fixture sampler may already include an empty terminal group.
  body.app.groups = body.app.groups.filter((group) => group.id !== 'terminals' || group.jobs.length > 0);
  const window = new Window();
  try {
    window.document.body.innerHTML = '<div id="root"></div>';
    const root = window.document.querySelector<HTMLElement>('#root')!;
    root.getBoundingClientRect = () => ({ width: 700 }) as DOMRect;
    let tick: () => void = () => undefined;
    let finishStop: (result: { status: number }) => void = () => undefined;
    let stops = 0;
    Object.assign(window, {
      setInterval: (callback: () => void) => { tick = callback; return 1; },
      testHost: {
        onReady: (ready: (context: object) => void) => ready({}),
        serviceRequest: async ({ method }: { method: string }) => {
          if (method === 'POST') {
            stops += 1;
            return new Promise((resolve) => { finishStop = resolve; });
          }
          return { status: 200, body: JSON.stringify(body) };
        },
      },
    });
    const settle = () => new Promise((resolve) => setTimeout(resolve, 0));
    window.eval(panel);
    await settle();
    const disclosure = root.querySelector<HTMLElement>('.job .disclosure')!;
    expect(disclosure.tagName).toBe('BUTTON');
    expect(disclosure.querySelector('.stop')).toBeNull();
    disclosure.focus();
    tick();
    await settle();
    expect(window.document.activeElement).toBe(disclosure);
    expect(root.querySelector('.job .disclosure')).toBe(disclosure);
    disclosure.click();
    expect(disclosure.getAttribute('aria-expanded')).toBe('true');
    expect(root.querySelector('.member')).not.toBeNull();
    expect(window.document.activeElement).toBe(disclosure);

    const stop = root.querySelector<HTMLElement>('.job .stop')!;
    stop.focus();
    stop.click();
    expect(stop.textContent).toBe('Stop bun run dev?');
    expect(disclosure.getAttribute('aria-expanded')).toBe('true');
    job.memory = 2_000_000;
    // Insert a job before the focused one, exercising keyed movement too.
    body.app.groups.find((group) => group.id === 'terminals')!.jobs.unshift({ ...job, pid: 300, title: 'other job' });
    tick();
    await settle();
    expect(stop.isConnected).toBe(true);
    expect(window.document.activeElement).toBe(stop);
    expect(stop.textContent).toBe('Stop bun run dev?');
    expect(stop.closest('.job')!.textContent).toContain('2 MB');
    stop.click();
    expect(stops).toBe(1);
    expect(stop.textContent).toBe('Stopping…');
    tick();
    await settle();
    expect(stop.hasAttribute('disabled')).toBe(true);
    expect(stop.textContent).toBe('Stopping…');
    finishStop({ status: 403 });
    await settle();
    expect(stop.hasAttribute('disabled')).toBe(false);
    expect(stop.textContent).toBe('Stop');
    expect(root.querySelector('.banner')!.textContent).toContain('Could not stop');
    stop.click();
    expect(stop.textContent).toBe('Stop bun run dev?');
    job.name = 'node';
    tick();
    await settle();
    expect(stop.isConnected).toBe(false);
    expect(root.querySelectorAll('.job .stop.armed').length).toBe(0);
    body.app.groups.find((group) => group.id === 'terminals')!.jobs = [];
    tick();
    await settle();
    expect(stop.isConnected).toBe(false);
  } finally {
    await window.happyDOM.close();
  }
});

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

test('a new ready while the service is unreachable keeps the panel paused', async () => {
  const body = await snapshot();
  const window = new Window();
  try {
    window.document.body.innerHTML = '<div id="root"></div>';
    const root = window.document.querySelector<HTMLElement>('#root')!;
    root.getBoundingClientRect = () => ({ width: 390 }) as DOMRect;
    let ready: (context: object) => void = () => undefined;
    let tick: () => void = () => undefined;
    let reachable = true;
    Object.assign(window, {
      setInterval: (callback: () => void) => { tick = callback; return 1; },
      testHost: {
        onReady: (handler: (context: object) => void) => { ready = handler; },
        serviceRequest: async () => {
          if (!reachable) throw new Error('Connection closed');
          return { status: 200, body: JSON.stringify(body) };
        },
      },
    });
    const settle = () => new Promise((resolve) => setTimeout(resolve, 0));
    window.eval(panel);
    ready({});
    await settle();
    const live = root.querySelector<HTMLElement>('.live')!;
    expect(live.textContent).toContain('Live');
    reachable = false;
    tick();
    await settle();
    expect(live.textContent).toBe('Paused');
    // A device change redraws the kept snapshot; that is not a fresh reading.
    ready({ device: { formFactor: 'phone', pointer: 'coarse', insets: { top: 0, right: 0, bottom: 0, left: 0 }, keyboard: 0 } });
    expect(live.textContent).toBe('Paused');
    expect(live.classList.contains('stale')).toBe(true);
    expect(root.querySelector<HTMLElement>('.banner')!.hidden).toBe(false);
  } finally {
    await window.happyDOM.close();
  }
});

test('on a phone ports are labels and the pointer is marked coarse', async () => {
  const body = await snapshot();
  body.servers = [{
    pid: 200, name: 'vite', executable: 'node', command: 'vite', ports: [5173],
    group: 'opencode', cpu: 0, memory: 1_000_000, job: null,
  }];
  const window = new Window();
  try {
    window.document.body.innerHTML = '<div id="root"></div>';
    const root = window.document.querySelector<HTMLElement>('#root')!;
    root.getBoundingClientRect = () => ({ width: 390 }) as DOMRect;
    let ready: (context: object) => void = () => undefined;
    const opened: string[] = [];
    Object.assign(window, {
      testHost: {
        onReady: (handler: (context: object) => void) => { ready = handler; },
        serviceRequest: async () => ({ status: 200, body: JSON.stringify(body) }),
        openUrl: async (url: string) => { opened.push(url); },
      },
    });
    const settle = () => new Promise((resolve) => setTimeout(resolve, 0));
    window.eval(panel);
    ready({ device: { formFactor: 'phone', pointer: 'coarse', insets: { top: 0, right: 0, bottom: 0, left: 0 }, keyboard: 0 } });
    await settle();
    expect(window.document.documentElement.dataset.pointer).toBe('coarse');
    const port = root.querySelector<HTMLElement>('.server .port')!;
    expect(port.tagName).toBe('SPAN');
    expect(port.textContent).toBe(':5173');
    port.click();
    expect(opened).toEqual([]);

    // A new ready that says desktop, such as the same frame on a host without `device`, turns them back into links at once.
    ready({});
    const link = root.querySelector<HTMLElement>('.server .port')!;
    expect(link.tagName).toBe('BUTTON');
    expect(window.document.documentElement.dataset.pointer).toBe('fine');
    link.click();
    expect(opened).toEqual(['http://localhost:5173']);
  } finally {
    await window.happyDOM.close();
  }
});

test('dev server ports open their address and stay right across samples', async () => {
  const body = await snapshot();
  const server = {
    pid: 200, name: 'vite', executable: 'node', command: 'vite', ports: [5173, 8089],
    group: 'opencode' as const, cpu: 50, memory: 1_000_000, job: null,
  };
  body.servers = [server];
  body.system.cores = 10;
  const window = new Window();
  try {
    window.document.body.innerHTML = '<div id="root"></div>';
    const root = window.document.querySelector<HTMLElement>('#root')!;
    root.getBoundingClientRect = () => ({ width: 700 }) as DOMRect;
    let tick: () => void = () => undefined;
    const opened: string[] = [];
    Object.assign(window, {
      setInterval: (callback: () => void) => { tick = callback; return 1; },
      testHost: {
        onReady: (ready: (context: object) => void) => ready({}),
        serviceRequest: async () => ({ status: 200, body: JSON.stringify(body) }),
        openUrl: async (url: string) => { opened.push(url); },
      },
    });
    const settle = () => new Promise((resolve) => setTimeout(resolve, 0));
    window.eval(panel);
    await settle();
    const row = root.querySelector<HTMLElement>('.server')!;
    // 50% of one core on a ten-core machine is 5% of the machine.
    expect(row.querySelectorAll('.cell')[0]!.textContent).toBe('5.0%');
    const first = row.querySelector<HTMLElement>('.port')!;
    expect(first.tagName).toBe('BUTTON');
    first.click();
    expect(opened).toEqual(['http://localhost:5173']);

    // The first port goes away: the button now first in line must open the port it shows.
    server.ports = [8089];
    tick();
    await settle();
    const ports = [...root.querySelectorAll<HTMLElement>('.server .port')];
    expect(ports.map((port) => port.textContent)).toEqual([':8089']);
    ports[0]!.click();
    expect(opened).toEqual(['http://localhost:5173', 'http://localhost:8089']);
  } finally {
    await window.happyDOM.close();
  }
});
