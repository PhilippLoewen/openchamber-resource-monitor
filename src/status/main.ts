// The Work Status section: what OpenChamber costs right now, the machine's
// load, and the ports dev servers listen on. The rail panel has the detail.
import { connectHost } from '@openchamber/sdk';
import { applyHostReady } from '@openchamber/sdk/ui';

import { mountChart } from '../shared/chart.ts';
import { FAILURE_TEXT, POLL_MS, applyDevice, portButton, startPolling } from '../shared/client.ts';
import { el, reconcileChildren, setText } from '../shared/dom.ts';
import { COLORS, PRESSURE_PERCENT, formatBytes, formatPercent, formatUsage, percentOf, setLocale } from '../shared/format.ts';
import { HISTORY_POINTS, type Snapshot } from '../shared/snapshot.ts';
import { BASE_STYLE, STATUS_STYLE } from '../shared/style.ts';

const host = connectHost();
const root = document.querySelector<HTMLElement>('#root');
if (!root) throw new Error('Missing #root');
const style = document.createElement('style');
style.textContent = BASE_STYLE + STATUS_STYLE;
document.head.append(style);

/** A memory meter turns to the warning colour once it is nearly full. */
const meter = (color: string, warns = false) => {
  const fill = el('span');
  fill.style.background = color;
  fill.style.width = '0%';
  return {
    element: el('div', 'meter', '', [fill]),
    set: (share: number) => {
      fill.style.width = `${Math.min(100, Math.max(0, share))}%`;
      if (warns) fill.style.background = share >= PRESSURE_PERCENT ? COLORS.pressure : color;
    },
  };
};

const appChart = mountChart({ label: 'OpenChamber memory', color: COLORS.app, height: 18, capacity: HISTORY_POINTS, format: formatBytes, intervalSeconds: POLL_MS / 1000 });
const appValue = el('span', 'value num', '–');
appValue.title = 'Memory and CPU of OpenChamber, OpenCode, and everything they started. CPU is a percentage of total machine capacity: all logical cores together are 100%, on the same scale as the CPU line.';
const cpuMeter = meter(COLORS.cpu);
const cpuValue = el('span', 'value num', '–');
const memoryMeter = meter(COLORS.memory, true);
const memoryValue = el('span', 'value num', '–');
// Two strips: video memory on top, compute underneath.
const gpuMemoryMeter = meter(COLORS.gpu, true);
const gpuComputeMeter = meter(COLORS.gpu);
const gpuValue = el('span', 'value num', '–');
const ports = el('div', 'ports');
const serversValue = el('span', 'note num');

const appLine = el('div', 'line', '', [el('span', 'what', 'OpenChamber'), appChart.element, appValue]);
const cpuLine = el('div', 'line', '', [el('span', 'what', 'CPU'), cpuMeter.element, cpuValue]);
const memoryLine = el('div', 'line', '', [el('span', 'what', 'Memory'), memoryMeter.element, memoryValue]);
const gpuLine = el('div', 'line', '', [el('span', 'what', 'GPU'), el('div', 'meters', '', [gpuMemoryMeter.element, gpuComputeMeter.element]), gpuValue]);
// Ports take the meter and value columns together; a count of the rest follows them.
const serversLine = el('div', 'line', '', [el('span', 'what', 'Dev servers'), ports]);
serversLine.hidden = true;
const note = el('div', 'note', 'Reading…');
note.setAttribute('role', 'status');
root.append(note, appLine, cpuLine, memoryLine, gpuLine, serversLine);
for (const line of [appLine, cpuLine, memoryLine, gpuLine]) line.hidden = true;

let lastSnapshot: Snapshot | null = null;

const render = (snapshot: Snapshot): void => {
  lastSnapshot = snapshot;
  const { system, app } = snapshot;
  // Without the process list the OpenChamber line would show a stale number as live.
  const processesMissing = snapshot.warnings.includes('processes-unavailable');
  note.hidden = !processesMissing;
  if (note.className !== 'note error') note.className = 'note error';
  setText(note, processesMissing ? 'Could not read the process list; showing system totals only.' : '');
  for (const line of [cpuLine, memoryLine]) line.hidden = false;
  appLine.hidden = processesMissing;
  setText(appValue, `${formatBytes(app.memory)} · ${formatPercent(app.cpu)}`);
  appChart.update(snapshot.history.app.memory, Math.max(app.memory, ...snapshot.history.app.memory) * 1.15);
  cpuMeter.set(system.cpu ?? 0);
  setText(cpuValue, formatPercent(system.cpu));
  memoryMeter.set(percentOf(system.memoryUsed, system.memoryTotal));
  const memoryPressure = percentOf(system.memoryUsed, system.memoryTotal) >= PRESSURE_PERCENT;
  memoryValue.textContent = formatUsage(system.memoryUsed, system.memoryTotal);
  if (memoryPressure) memoryValue.append(el('span', 'sr-only', ', nearly full'));
  memoryValue.title = memoryPressure ? 'Memory nearly full' : '';
  // No readable GPU: the line stays out, no note.
  const gpu = snapshot.gpu;
  if (gpu === null) {
    gpuLine.hidden = true;
  } else {
    gpuLine.hidden = false;
    gpuMemoryMeter.set(percentOf(gpu.memoryUsed, gpu.memoryTotal));
    // An empty strip would read as idle; an unreported compute share shows none.
    gpuComputeMeter.element.hidden = gpu.utilization === null;
    gpuComputeMeter.set(gpu.utilization ?? 0);
    const memoryText = formatUsage(gpu.memoryUsed, gpu.memoryTotal);
    gpuValue.textContent = gpu.utilization !== null ? `${memoryText} · ${formatPercent(gpu.utilization)}` : memoryText;
    if (percentOf(gpu.memoryUsed, gpu.memoryTotal) >= PRESSURE_PERCENT) gpuValue.append(el('span', 'sr-only', ', video memory nearly full'));
    const cards = gpu.devices.length > 1 ? 'GPUs' : 'GPU';
    gpuValue.title = gpu.utilization !== null
      ? `Video memory of the machine's NVIDIA ${cards} · ${formatPercent(gpu.utilization)} compute`
      : `Video memory of the machine's NVIDIA ${cards}`;
  }
  const listening = [...new Set(snapshot.servers.flatMap((server) => server.ports))].sort((a, b) => a - b);
  serversLine.hidden = listening.length === 0 || processesMissing;
  setText(serversValue, listening.length > 6 ? `+${listening.length - 6}` : '');
  // A port button kept between samples keeps its hover and focus.
  reconcileChildren(ports, [...listening.slice(0, 6).map((port) => portButton(host, port)), ...(listening.length > 6 ? [serversValue] : [])]);
};

// The host sizes the frame to this, up to its limit.
let reportedHeight = -1;
new ResizeObserver(() => {
  const height = Math.ceil(root.getBoundingClientRect().height);
  if (height === reportedHeight) return;
  reportedHeight = height;
  void host.setHeight(height).catch(() => undefined);
}).observe(root);

let started = false;
host.onReady((context) => {
  applyHostReady(context, document.documentElement);
  setLocale(context.locale);
  // As in the panel: finger-sized ports, and labels where localhost is the phone.
  if (applyDevice(context.device) && lastSnapshot) render(lastSnapshot);
  if (started) return;
  started = true;
  startPolling(host, root, render, (failure) => {
    // A device change must not draw the old readings over the failure.
    lastSnapshot = null;
    note.hidden = false;
    note.className = 'note error';
    note.textContent = FAILURE_TEXT[failure];
    for (const line of [appLine, cpuLine, memoryLine, gpuLine, serversLine]) line.hidden = true;
  });
});
