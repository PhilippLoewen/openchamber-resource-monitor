// Canned `GET /snapshot` answers for the panel check (see panel-check.config.mjs).
// The values are the longest realistic ones: a long host name and CPU model, wrapping
// command lines, a server with many ports, a job with idle members.

const GB = 1024 ** 3;
const MB = 1024 ** 2;

const wave = (points, low, high, period) => Array.from({ length: points }, (_, index) => {
  const swing = (Math.sin(index / period) + Math.sin(index / (period * 0.37))) / 4 + 0.5;
  return low + (high - low) * swing;
});

const row = (pid, ppid, name, label, command, cpu, memory, ports = []) => ({ pid, ppid, name, label, command, cpu, memory, ports });

const VITE_COMMAND = '/home/dev/.local/share/mise/installs/node/26.15.1/bin/node /home/dev/Projects/web/storefront-with-a-long-name/node_modules/.bin/vite dev --host 0.0.0.0 --port 5173 --strictPort --mode development';

const viteJob = {
  pid: 4200, name: 'bun', title: 'bun run dev --filter storefront-with-a-long-name', command: 'bun run dev --filter storefront-with-a-long-name',
  cpu: 212, memory: 1.4 * GB, ports: [5173, 5174, 24678], count: 6,
  members: [
    row(4201, 4200, 'node', 'vite', VITE_COMMAND, 180, 900 * MB, [5173, 5174, 24678]),
    row(4202, 4201, 'esbuild', 'esbuild', '/home/dev/Projects/web/storefront-with-a-long-name/node_modules/@esbuild/linux-x64/bin/esbuild --service=0.25.0 --ping', 30, 320 * MB),
  ],
};
const testJob = { pid: 4300, name: 'cargo', title: 'cargo test --workspace', command: 'cargo test --workspace', cpu: 640, memory: 2.2 * GB, ports: [], count: 1, members: [] };
const apiJob = {
  pid: 5100, name: 'uv', title: 'uv run uvicorn api.main:app --reload', command: 'uv run uvicorn api.main:app --reload --port 8000', cpu: 3, memory: 210 * MB, ports: [8000], count: 3,
  members: [row(5101, 5100, 'python3.13', 'uvicorn', '/home/dev/Projects/api/.venv/bin/python3.13 -m uvicorn api.main:app --reload --port 8000', 3, 180 * MB, [8000])],
};
const mcpJob = { pid: 5200, name: 'node', title: 'kagi-mcp', command: 'node /home/dev/.cache/mcp/kagi-mcp/dist/index.js --stdio', cpu: 0.2, memory: 95 * MB, ports: [], count: 1, members: [] };

const groups = [
  {
    id: 'app', cpu: 1.8, memory: 1.1 * GB, count: 9, jobs: [],
    processes: [
      row(100, 1, 'OpenChamber', 'OpenChamber', '/opt/OpenChamber/openchamber --ozone-platform-hint=auto', 9, 420 * MB),
      row(130, 100, 'OpenChamber', 'Renderer', '/opt/OpenChamber/openchamber --type=renderer --enable-features=WaylandWindowDecorations', 14, 510 * MB),
      row(140, 100, 'node', 'Resource Monitor', 'node /home/dev/.config/openchamber/extensions/openchamber-resource-monitor/service/main.js', 0.4, 64 * MB),
    ],
  },
  {
    id: 'opencode', cpu: 0.9, memory: 780 * MB, count: 7, jobs: [apiJob, mcpJob],
    processes: [row(300, 100, 'opencode', 'opencode', 'opencode serve --port 0 --hostname 127.0.0.1', 6, 470 * MB)],
  },
  {
    id: 'terminals', cpu: 26.7, memory: 3.7 * GB, count: 9, jobs: [viteJob, testJob],
    processes: [row(400, 100, 'fish', 'fish', '/usr/bin/fish --login', 0, 12 * MB)],
  },
];

const servers = [
  { pid: 4201, name: 'vite', executable: 'node', command: VITE_COMMAND, ports: [5173, 5174, 24678], group: 'terminals', cpu: 210, memory: 1.2 * GB, job: { pid: 4200, name: 'bun', title: viteJob.title } },
  { pid: 5101, name: 'uvicorn', executable: 'python3.13', command: apiJob.members[0].command, ports: [8000], group: 'opencode', cpu: 3, memory: 180 * MB, job: { pid: 5100, name: 'uv', title: apiJob.title } },
  { pid: 6100, name: 'syncthing', executable: 'syncthing', command: '/usr/bin/syncthing serve --no-browser --logflags=0', ports: [8384, 22000, 21027, 3000, 3001, 3002, 3003, 9229], group: 'app', cpu: 1, memory: 140 * MB, job: null },
];

const POINTS = 720;

export const full = () => ({
  at: Date.now(),
  intervalMs: 5000,
  system: {
    hostname: 'workstation-with-a-rather-long-hostname.lan.example.org', platform: 'linux', release: '7.4.0-1', arch: 'x64',
    cpuModel: 'AMD Ryzen 9 9950X3D 16-Core Processor', cores: 32, cpu: 31.4, load: [10.02, 7.61, 5.4],
    memoryTotal: 63.9 * GB, memoryUsed: 59.6 * GB, uptimeSeconds: 6 * 86_400 + 5 * 3_600,
  },
  app: { rootPid: 100, rootName: 'OpenChamber', cpu: 29.4, memory: 5.6 * GB, groups },
  outside: [row(9100, 9000, 'opencode', 'opencode', 'opencode --continue --model anthropic/claude-opus-5-6 /home/dev/Projects/another-project', 4, 610 * MB)],
  servers,
  gpu: {
    devices: [
      { index: 0, name: 'NVIDIA GeForce RTX 5090', memoryTotal: 32 * GB, memoryUsed: 30.4 * GB, utilization: 87 },
      { index: 1, name: 'NVIDIA GeForce RTX 4060 Ti', memoryTotal: 16 * GB, memoryUsed: 1.2 * GB, utilization: 3 },
    ],
    memoryTotal: 48 * GB, memoryUsed: 31.6 * GB, utilization: 87,
    processes: [
      { pid: 7100, name: '/usr/local/bin/ollama', memory: 22.4 * GB, group: 'opencode' },
      { pid: 7200, name: '/home/dev/.local/share/comfyui/venv/bin/python3.13', memory: 7.1 * GB, group: null },
      { pid: 130, name: '/opt/OpenChamber/openchamber', memory: 0.9 * GB, group: 'app' },
    ],
  },
  history: {
    system: { cpu: wave(POINTS, 4, 78, 40), memory: wave(POINTS, 41 * GB, 59.6 * GB, 90) },
    app: { cpu: wave(POINTS, 1, 30, 25), memory: wave(POINTS, 3.1 * GB, 5.6 * GB, 70) },
    gpu: { memory: wave(POINTS, 12 * GB, 31.6 * GB, 120), utilization: wave(POINTS, 0, 92, 30) },
  },
  warnings: [],
});

/** A machine that just started the app: no GPU, no servers, no jobs, a few points of history. */
export const quiet = () => {
  const snapshot = full();
  return {
    ...snapshot,
    system: { ...snapshot.system, hostname: 'laptop', cpuModel: 'Apple M4', platform: 'darwin', arch: 'arm64', cores: 10, cpu: 3.2, memoryTotal: 16 * GB, memoryUsed: 7.4 * GB, uptimeSeconds: 1_260 },
    app: { rootPid: 100, rootName: 'OpenChamber', cpu: 0.6, memory: 0.9 * GB, groups: [{ ...groups[0], cpu: 0.6, memory: 0.9 * GB, count: 3 }] },
    outside: [],
    servers: [],
    gpu: null,
    history: { system: { cpu: [2, 3.2], memory: [7.3 * GB, 7.4 * GB] }, app: { cpu: [0.5, 0.6], memory: [0.9 * GB, 0.9 * GB] }, gpu: { memory: [], utilization: [] } },
  };
};

/** Both readings failed: the banner carries both warnings, and the last good numbers stay. */
export const partial = () => ({ ...full(), servers: [], warnings: ['processes-unavailable', 'ports-unavailable'] });
