import { connectHost } from '@openchamber/sdk';
import { applyHostReady } from '@openchamber/sdk/ui';

import { mountChart } from '../shared/chart.ts';
import { FAILURE_TEXT, POLL_MS, applyDevice, portButton, requestStop, startPolling, type PollFailure, type StopRequest } from '../shared/client.ts';
import {
  COLORS,
  GROUP_LABELS,
  PRESSURE_PERCENT,
  SERVER_ORIGIN,
  executableName,
  formatBytes,
  formatPercent,
  formatUptime,
  jobDetail,
  percentOf,
  platformName,
  processCpuPercent,
  processLabel,
  setLocale,
} from '../shared/format.ts';
import { el, reconcileChildren } from '../shared/dom.ts';
import { BASE_STYLE, PANEL_STYLE } from '../shared/style.ts';
import { HISTORY_POINTS, type DevServer, type GroupId, type Job, type ProcessGroup, type ProcessRow, type Snapshot } from '../shared/snapshot.ts';

const host = connectHost();
const root = document.querySelector<HTMLElement>('#root');
if (!root) throw new Error('Missing #root');
const style = document.createElement('style');
style.textContent = BASE_STYLE + PANEL_STYLE;
document.head.append(style);

const INTERVAL_SECONDS = POLL_MS / 1000;

const nowrap = (text: string): HTMLElement => el('span', 'nowrap', text);

/**
 * Whether the next click on `target` comes from a finger or a pen, judged by the pointer that
 * pressed it rather than the device, so a mouse on a touch laptop keeps the desktop behaviour.
 * A keyboard click is not.
 */
const touchClicks = (target: HTMLElement): (() => boolean) => {
  let pointerType = '';
  target.addEventListener('pointerdown', (event) => { pointerType = event.pointerType; });
  // A touch that turned into a scroll never clicks; a later key press must not inherit it.
  const forget = (): void => { pointerType = ''; };
  target.addEventListener('pointercancel', forget);
  target.addEventListener('keydown', forget);
  return () => {
    const touch = pointerType === 'touch' || pointerType === 'pen';
    pointerType = '';
    return touch;
  };
};

// ----- Skeleton, built once -----

const banner = el('div', 'banner');
banner.setAttribute('role', 'status');
banner.hidden = true;

const hostName = el('div', 'host-name', 'This machine');
const hostMeta = el('div', 'host-meta', 'Reading…');
const live = el('div', 'live stale', 'Starting');
const head = el('div', 'head');
head.append(el('div', 'titles', '', [hostName, hostMeta]), live);

/** A label, a big value and its history: a card of its own, or one half of the GPU card. */
// A memory chart stays high most of the time; a lighter fill keeps it from reading as a solid block.
const gauge = (label: string, color: string, format: (value: number) => string, half = false, fillOpacity?: number) => {
  const value = el('span', 'big num', '–');
  const side = el('span', 'sub num');
  const top = el('div', 'card-top', '', [el('span', half ? 'sub' : 'label', label), el('span', 'grow'), side]);
  const chart = mountChart({ label, color, height: half ? 44 : 56, capacity: HISTORY_POINTS, format, intervalSeconds: INTERVAL_SECONDS, fillOpacity });
  const sub = el('div', 'sub num');
  const element = el('div', half ? 'gauge' : 'card', '', [top, value, chart.element, sub]);
  return { element, value, side, sub, chart, color };
};

const cpu = gauge('CPU', COLORS.cpu, formatPercent);
const memory = gauge('Memory', COLORS.memory, formatBytes, false, 0.16);

// The GPU spans the grid: video memory and compute side by side, each with
// its own history, then the cards and the processes holding the memory.
const vram = gauge('Video memory', COLORS.gpu, formatBytes, true, 0.16);
const compute = gauge('Compute', COLORS.gpu, formatPercent, true);
const gpuName = el('span', 'sub device');
// One row per card, only when there is more than one to break down.
const gpuLegend = el('div', 'legend');
gpuLegend.hidden = true;
// The processes holding video memory, largest first, when any lists itself.
const gpuProcList = el('div', 'legend');
gpuProcList.hidden = true;
const gpuCard = el('div', 'card wide', '', [
  el('div', 'card-top', '', [el('span', 'label', 'GPU'), el('span', 'grow'), gpuName]),
  el('div', 'halves', '', [vram.element, compute.element]),
  gpuLegend,
  gpuProcList,
]);
gpuCard.hidden = true;
const grid = el('div', 'grid', '', [cpu.element, memory.element, gpuCard]);

const appValue = el('span', 'big num', '–');
const appCpuValue = el('span', 'sub num');
const appChart = mountChart({ label: 'OpenChamber memory', color: COLORS.app, height: 44, capacity: HISTORY_POINTS, format: formatBytes, intervalSeconds: INTERVAL_SECONDS });
const appStack = el('div', 'stack');
const appLegend = el('div', 'legend');
const appCard = el('div', 'card', '', [
  el('div', 'card-top', '', [el('span', 'label', 'OpenChamber'), el('span', 'grow'), appCpuValue]),
  appValue,
  el('div', 'sub', 'The app, OpenCode, and everything they started'),
  appChart.element,
  appStack,
  appLegend,
]);

// Every row is name · action · CPU · memory, so Stop sits centred beside the numbers.
const columns = (): HTMLElement => {
  const cpuHead = el('span', 'cell', 'CPU');
  cpuHead.title = 'CPU as a percentage of total machine capacity, on the same scale as the CPU card.';
  return el('div', 'cols', '', [el('span'), el('span'), cpuHead, el('span', 'cell', 'Memory')]);
};
const actionCell = (button?: HTMLElement): HTMLElement => {
  const cell = el('span', 'action', '', button ? [button] : []);
  // Keyed, so the cell and its Stop survive the name cell changing tag (a job turning foldable or plain).
  cell.dataset.key = 'action';
  return cell;
};

const serversCount = el('span', 'count');
const serversList = el('div', 'list');
const serversEmpty = el('div', 'empty', 'No dev servers right now. Servers started by an agent, a project action, or the terminal show up here with their ports.');
const serversSection = el('section', 'section', '', [
  el('div', 'section-head', '', [el('h2', 'section-title', 'Dev servers'), serversCount]),
  serversList,
  serversEmpty,
]);

const groupsBox = el('div', 'list');
const processesSection = el('section', 'section', '', [
  el('div', 'section-head', '', [el('h2', 'section-title', 'Processes')]),
  columns(),
  groupsBox,
]);

const outsideBox = el('div', 'list');
const outsideSection = el('section', 'section', '', [
  el('div', 'section-head', '', [el('h2', 'section-title', 'OpenCode outside OpenChamber')]),
  outsideBox,
]);
outsideSection.hidden = true;

const footnote = el('div', 'footnote', 'CPU everywhere is a percentage of total machine capacity: all logical cores together are 100%. Memory is resident memory: pages a process shares with others count in each of them.');

root.append(banner, head, grid, appCard, serversSection, processesSection, outsideSection, footnote);

// ----- Stop -----

let refresh: () => void = () => undefined;

/**
 * A line under the row a Stop belongs to, where the eye already is: the whole question while a tapped
 * Stop waits for its second tap (the button only says "Stop?", and the name beside it may be cut off),
 * or that the stop failed. Kept by the button's key, so the rows drawn on the next poll show it again.
 */
type StopNote = { key: string; text: string };
let stopQuestion: StopNote | null = null;
let stopFailure: StopNote | null = null;
/** The one Stop waiting for its second click. Arming another settles it, and so does its button leaving the page. */
let armedStop: { button: HTMLElement; disarm: () => void } | null = null;

/** Draws the kept snapshot again. One that cannot be drawn is the poll's to report, not a click's. */
const redraw = (): void => {
  if (!lastSnapshot) return;
  try {
    render(lastSnapshot);
  } catch {
    // The next poll shows the failure.
  }
};

const withStopNote = <T extends HTMLElement>(row: T, stop: HTMLElement | undefined): T => {
  const shown = [stopQuestion, stopFailure].find((note) => note !== null && note.key === stop?.dataset.key);
  if (!stop || !shown) return row;
  const note = el('span', shown === stopQuestion ? 'stop-note' : 'stop-note failed', shown.text);
  note.dataset.key = 'stop-note';
  // The button's label already asks the question, and the banner announces a failure.
  note.setAttribute('aria-hidden', 'true');
  row.append(note);
  return row;
};

/**
 * A text button that asks once before it acts: the first click turns it
 * into "Stop …?", the second stops. It settles back after a few seconds.
 * Rows that stop the same job (a server, another server, the job itself) each pass a `place`,
 * which keeps their buttons, and the line under each, apart.
 */
const stopButton = (label: string, question: string, target: StopRequest, place = ''): HTMLButtonElement => {
  const button = el('button', 'stop', label);
  button.type = 'button';
  const key = JSON.stringify([target, question, place]);
  button.dataset.key = key;
  button.setAttribute('aria-label', `${label}: ${question.replace(/\?$/, '')}`);
  let armed = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  // The question this button put under its row; a button drawn later with the same key has its own.
  let asked: StopNote | null = null;
  const byTouch = touchClicks(button);
  const forgetQuestion = (): void => {
    const mine = asked !== null && stopQuestion === asked;
    asked = null;
    if (!mine) return;
    stopQuestion = null;
    redraw();
  };
  const disarm = (): void => {
    clearTimeout(timer);
    armed = false;
    if (armedStop?.button === button) armedStop = null;
    button.classList.remove('armed');
    button.textContent = label;
    button.setAttribute('aria-label', `${label}: ${question.replace(/\?$/, '')}`);
    forgetQuestion();
  };
  button.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    const touch = byTouch();
    if (button.disabled) return;
    if (!armed) {
      // Only one Stop asks at a time, so an armed button never waits without its question in view.
      armedStop?.disarm();
      armed = true;
      armedStop = { button, disarm };
      button.classList.add('armed');
      // Tapped on a phone, the full question in the button would squeeze the job's name into a
      // sliver, so the button stays short and the question takes a line of its own under the row.
      button.textContent = touch ? `${label}?` : question;
      button.setAttribute('aria-label', question);
      timer = setTimeout(disarm, 4_000);
      if (touch) {
        asked = { key, text: question };
        stopQuestion = asked;
        redraw();
      }
      return;
    }
    clearTimeout(timer);
    // Pending, it is no longer the armed one: arming another Stop must not reset it.
    if (armedStop?.button === button) armedStop = null;
    button.disabled = true;
    button.textContent = 'Stopping…';
    button.setAttribute('aria-label', `Stopping… ${question.replace(/\?$/, '')}`);
    void requestStop(host, target).then((ok) => {
      button.disabled = false;
      disarm();
      if (!ok) showStopError(key, question.replace(/^Stop /, '').replace(/\?$/, ''));
      refresh();
    });
    forgetQuestion();
  });
  return button;
};

// ----- Rows -----

let logicalCores = 1;

/**
 * Every CPU cell reads as a share of the whole machine. Groups already come
 * that way; processes, jobs and servers count 100 per core and are divided here.
 */
const cpuCell = (value: number | null, scale: 'share' | 'per-core'): HTMLElement => {
  const share = scale === 'per-core' ? processCpuPercent(value, logicalCores) : value;
  // Below one percent of a core a number is noise; it stays readable but recedes.
  return el('span', share !== null && share * logicalCores >= 1 ? 'cell num' : 'cell num quiet', formatPercent(share));
};
const memoryCell = (value: number): HTMLElement => el('span', 'cell num', formatBytes(value));

const textBlock = (title: string, detail: string): HTMLElement => {
  const titleLine = el('span', 'title-line', '', [el('span', 'pname', title)]);
  const block = el('div', 'who', '', [titleLine]);
  if (detail) block.append(el('span', 'pdetail', detail));
  return block;
};

// What a mouse reads in a row's tooltip (pid, the exact command line), a finger gets by tapping
// the row: the text opens across the row, under it. reconcileChildren copies the class from each
// fresh row, so the rows a tap opened are kept here by key, and dropped once they're gone.
const revealedRows = new Set<string>();

const revealOnTap = (row: HTMLElement, key: string, text: string, toggles = true): void => {
  row.title = text;
  row.append(el('span', 'pextra', text));
  if (toggles) {
    row.dataset.reveal = key;
    row.classList.toggle('revealed', revealedRows.has(key));
  }
  const byTouch = touchClicks(row);
  row.addEventListener('click', (event) => {
    // A reused row keeps this first handler, so it asks the row as drawn now: a job that turned
    // foldable no longer reveals on a tap, one that turned plain does.
    const current = row.dataset.reveal;
    // Stop and the ports stop their clicks; a disclosure inside the row is its own action.
    if (!byTouch() || !current || (event.target instanceof Element && event.target.closest('button'))) return;
    if (revealedRows.has(current)) revealedRows.delete(current);
    else revealedRows.add(current);
    row.classList.toggle('revealed', revealedRows.has(current));
  });
};

const processRow = (process: ProcessRow, role: 'root' | 'self' | 'other', className = 'row'): HTMLElement => {
  const { title, detail } = processLabel(process, role);
  const row = el('div', className, '', [textBlock(title, detail), actionCell(), cpuCell(process.cpu, 'per-core'), memoryCell(process.memory)]);
  row.dataset.key = `process:${process.pid}:${process.name}`;
  revealOnTap(row, row.dataset.key, `${process.name} · pid ${process.pid}${process.command ? `\n${process.command}` : ''}`);
  return row;
};

const openJobs = new Set<number>();

const jobRow = (job: Job, stoppable: boolean): HTMLElement => {
  // A job with nothing worth unfolding is one plain row.
  const foldable = job.members.length > 0 && job.count > 1;
  const open = foldable && openJobs.has(job.pid);
  const detail = jobDetail(job);
  const stop = stoppable ? stopButton('Stop', `Stop ${job.title}?`, { kind: 'job', pid: job.pid, name: job.name }) : undefined;
  const line = el('div', foldable ? 'row job foldable' : 'row job', '', [textBlock(job.title, detail), actionCell(stop), cpuCell(job.cpu, 'per-core'), memoryCell(job.memory)]);
  // A foldable job's tap unfolds it, and its command line opens with it.
  revealOnTap(line, `job:${job.pid}:${job.name}`, job.command || job.title, !foldable);
  withStopNote(line, stop);
  line.classList.toggle('open', open);
  // Unfolded, commands wrap in full instead of ending in an ellipsis.
  const wrapper = el('div', open ? 'job-wrap open' : 'job-wrap', '', [line]);
  wrapper.dataset.key = `job:${job.pid}:${job.name}`;
  if (foldable) {
    const disclosure = el('button', 'who disclosure', '', [...line.firstElementChild!.children]);
    disclosure.type = 'button';
    disclosure.setAttribute('aria-expanded', String(open));
    line.firstElementChild!.replaceWith(disclosure);
    const toggle = (): void => {
      if (openJobs.has(job.pid)) openJobs.delete(job.pid);
      else openJobs.add(job.pid);
      if (lastSnapshot) render(lastSnapshot);
    };
    disclosure.addEventListener('click', toggle);
  }
  if (open) {
    const members = el('div', 'members', '', job.members.map((member) => processRow(member, 'other', 'row member')));
    const quiet = job.count - job.members.length;
    if (quiet > 0) members.append(el('div', 'more', quiet === 1 ? '1 more process, idle' : `${quiet} more processes, idle`));
    wrapper.append(members);
  }
  return wrapper;
};

// Groups start unfolded; the ones the user folds are remembered on this device.
const COLLAPSED_KEY = 'collapsed-groups';
const collapsedGroups = new Set<GroupId>();
let deviceStorage = false;

const saveCollapsed = (): void => {
  if (!deviceStorage) return;
  void host.storage.set(COLLAPSED_KEY, [...collapsedGroups], { scope: 'device' }).catch(() => undefined);
};

const loadCollapsed = async (): Promise<void> => {
  if (!deviceStorage) return;
  try {
    const stored = await host.storage.get(COLLAPSED_KEY, { scope: 'device' });
    if (!Array.isArray(stored)) return;
    for (const id of stored) if (id === 'app' || id === 'opencode' || id === 'terminals') collapsedGroups.add(id);
    if (lastSnapshot) render(lastSnapshot);
  } catch {
    // Unreadable preference: groups stay unfolded.
  }
};

const groupBlock = (group: ProcessGroup, roleOf: (row: ProcessRow) => 'root' | 'self' | 'other'): HTMLElement => {
  const dot = el('span', 'dot');
  dot.style.background = COLORS[group.id];
  const stopAll = group.id === 'terminals' && group.jobs.length > 0
    ? stopButton('Stop all', 'Stop everything running in the terminal?', { kind: 'terminals' })
    : undefined;
  const name = el('button', 'gname disclosure', '', [dot, el('b', '', GROUP_LABELS[group.id]), el('span', 'count', String(group.count))]);
  name.type = 'button';
  const collapsed = collapsedGroups.has(group.id);
  const header = withStopNote(el('div', collapsed ? 'group-head foldable' : 'group-head foldable open', '', [name, actionCell(stopAll), cpuCell(group.cpu, 'share'), memoryCell(group.memory)]), stopAll);
  name.setAttribute('aria-expanded', String(!collapsed));
  const toggle = (): void => {
    if (collapsedGroups.has(group.id)) collapsedGroups.delete(group.id);
    else collapsedGroups.add(group.id);
    saveCollapsed();
    if (lastSnapshot) render(lastSnapshot);
  };
  name.addEventListener('click', toggle);
  // Terminal jobs can be stopped; an agent's job only while it serves a port,
  // since OpenCode's provider CLIs and MCP servers are jobs too.
  const stoppable = (job: Job): boolean => group.id === 'terminals' || (group.id === 'opencode' && job.ports.length > 0);
  const block = el('div', 'group', '', collapsed ? [header] : [
    header,
    ...group.processes.map((process) => processRow(process, roleOf(process))),
    ...group.jobs.map((job) => jobRow(job, stoppable(job))),
  ]);
  block.style.setProperty('--group-color', COLORS[group.id]);
  block.dataset.key = group.id;
  return block;
};

const serverRow = (server: DevServer): HTMLElement => {
  const ports = server.ports.map((port) => portButton(host, port));
  // Ports wrap inside the name cell; who started it rides on the detail line, clear of Stop.
  const title = el('div', 'title-line ports-line', '', [el('span', 'port-set', '', ports), el('span', 'pname strong', server.name)]);
  const stop = server.job ? stopButton('Stop', `Stop ${server.job.title}?`, { kind: 'job', pid: server.job.pid, name: server.job.name }, `server:${server.pid}`) : undefined;
  const who = el('div', 'who', '', [title]);
  const detail = el('span', 'pdetail', '', [el('span', 'origin', SERVER_ORIGIN[server.group])]);
  if (server.job) detail.append(el('span', '', server.job.title));
  who.append(detail);
  const row = el('div', 'row server', '', [who, actionCell(stop), cpuCell(server.cpu, 'per-core'), memoryCell(server.memory)]);
  row.dataset.key = `server:${server.pid}:${server.executable}`;
  revealOnTap(row, row.dataset.key, `pid ${server.pid}${server.command ? `\n${server.command}` : ''}`);
  return withStopNote(row, stop);
};

const renderStack = (target: HTMLElement, parts: { value: number; color: string; label: string }[], total: number): void => {
  target.replaceChildren(...parts.filter((part) => part.value > 0).map((part) => {
    const span = el('span');
    span.style.width = `${Math.min(100, (part.value / Math.max(1, total)) * 100)}%`;
    span.style.background = part.color;
    span.title = part.label;
    return span;
  }));
};

const WARNING_TEXT = {
  'processes-unavailable': 'The process list could not be read just now. OpenChamber\'s numbers are from the last reading that worked.',
  'ports-unavailable': 'Listening ports could not be read, so dev servers are not detected.',
} as const;

const groupColor = (id: GroupId): string => COLORS[id];

let failure: PollFailure | null = null;
/** What could not be stopped, while the banner says so. */
let stopError: string | null = null;
let stopErrorTimer: ReturnType<typeof setTimeout> | undefined;
let problems: string[] = [];
let lastSnapshot: Snapshot | null = null;

/** One banner, most urgent first: the service is unreachable, a Stop failed, a reading is partial. */
const updateBanner = (): void => {
  const text = failure !== null
    ? FAILURE_TEXT[failure]
    : stopError !== null
      ? `Could not stop ${stopError}. It may have ended already, or it is not something this panel stops.`
      : problems.join(' ');
  banner.hidden = text === '';
  banner.classList.toggle('error', failure !== null || stopError !== null);
  banner.textContent = text;
};

/** The banner names what could not be stopped, since it may be a screen away from the row; the row says it too. */
function showStopError(key: string, name: string): void {
  stopError = name;
  clearTimeout(stopErrorTimer);
  // The banner has the explanation; the row only marks which one it was.
  const note = { key, text: 'Could not stop it.' };
  stopErrorTimer = setTimeout(() => {
    stopError = null;
    if (stopFailure === note) stopFailure = null;
    redraw();
    updateBanner();
  }, 6_000);
  stopFailure = note;
  redraw();
  updateBanner();
}

/**
 * Memory and video memory read alike: used, its share, and what is free. Once nearly full the share,
 * the chart line and a "Nearly full" in the caption turn to the warning colour.
 */
const showMemory = (target: ReturnType<typeof gauge>, used: number, total: number, history: readonly number[]): void => {
  const share = percentOf(used, total);
  const pressure = share >= PRESSURE_PERCENT;
  target.value.textContent = formatBytes(used);
  target.side.textContent = formatPercent(share);
  target.side.classList.toggle('pressure', pressure);
  const free = [nowrap(`${formatBytes(Math.max(0, total - used))} free`), ' ', nowrap(`of ${formatBytes(total)}`)];
  target.sub.replaceChildren(...(pressure ? [el('span', 'pressure nowrap', 'Nearly full'), ' · ', ...free] : free));
  target.chart.setColor(pressure ? COLORS.pressure : target.color);
  target.chart.update(history, total);
};

/** Phrases joined by " · " that wrap only between each other, never inside "16-Core" or "59.6 GB". */
const phrases = (parts: string[]): (Node | string)[] => parts.flatMap((part, index) => (index === 0 ? [nowrap(part)] : [' · ', nowrap(part)]));

const render = (snapshot: Snapshot): void => {
  lastSnapshot = snapshot;
  const { system, app, gpu } = snapshot;
  logicalCores = system.cores;

  hostName.textContent = system.hostname;
  hostMeta.replaceChildren(...phrases([platformName(system.platform), system.arch, `up ${formatUptime(system.uptimeSeconds)}`, system.cpuModel].filter(Boolean)));

  cpu.value.textContent = formatPercent(system.cpu);
  cpu.side.textContent = `${system.cores} cores`;
  cpu.sub.replaceChildren(...(system.load ? [nowrap(`Load ${system.load.map((value) => value.toFixed(2)).join(' · ')}`)] : ['All cores together']));
  cpu.chart.update(snapshot.history.system.cpu, 100);

  showMemory(memory, system.memoryUsed, system.memoryTotal, snapshot.history.system.memory);

  // No readable GPU: the card stays out of the grid without a note.
  if (gpu === null) {
    gpuCard.hidden = true;
  } else {
    gpuCard.hidden = false;
    const multiCard = gpu.devices.length > 1;
    gpuName.textContent = multiCard ? `${gpu.devices.length} cards` : gpu.devices[0]?.name ?? '';
    showMemory(vram, gpu.memoryUsed, gpu.memoryTotal, snapshot.history.gpu.memory);
    compute.value.textContent = formatPercent(gpu.utilization);
    compute.sub.textContent = gpu.utilization === null ? 'Not reported by the driver' : multiCard ? 'Busiest card' : 'Whole card';
    // A service kept alive across an update may not report compute history yet.
    compute.chart.update(snapshot.history.gpu.utilization ?? [], 100);
    if (multiCard) {
      gpuLegend.hidden = false;
      gpuLegend.replaceChildren(...gpu.devices.map((device) => {
        const swatch = el('span', 'swatch');
        swatch.style.background = COLORS.gpu;
        return el('div', 'legend-row', '', [
          swatch,
          el('span', 'name', device.name, [el('span', 'muted', ` · GPU ${device.index}`)]),
          el('span', 'value num muted', formatPercent(device.utilization)),
          el('span', 'value num', formatBytes(device.memoryUsed)),
        ]);
      }));
    } else {
      gpuLegend.hidden = true;
    }
    const gpuProcesses = gpu.processes ?? [];
    if (gpuProcesses.length > 0) {
      gpuProcList.hidden = false;
      gpuProcList.replaceChildren(...gpuProcesses.map((process) => {
        // What OpenChamber started is tagged with its group after the name, so every name starts in line.
        const name = el('span', 'name', executableName(process.name) || `process ${process.pid}`);
        if (process.group !== null) {
          const dot = el('span', 'dot');
          dot.style.background = COLORS[process.group];
          name.append(el('span', 'owner', '', [dot, el('span', '', GROUP_LABELS[process.group])]));
        }
        const fill = el('span');
        fill.style.width = `${Math.min(100, percentOf(process.memory, gpu.memoryTotal))}%`;
        fill.style.background = COLORS.gpu;
        const row = el('div', 'legend-row proc', '', [name, el('span', 'value num', formatBytes(process.memory)), el('div', 'share', '', [fill])]);
        row.title = `${process.name || 'unnamed'} · pid ${process.pid}`;
        return row;
      }));
    } else {
      gpuProcList.hidden = true;
    }
  }

  appValue.textContent = formatBytes(app.memory);
  appCpuValue.textContent = `${formatPercent(app.cpu)} CPU`;
  appCpuValue.title = `Share of all ${system.cores} cores, the same scale as the CPU card`;
  appChart.update(snapshot.history.app.memory, Math.max(app.memory, ...snapshot.history.app.memory) * 1.15);
  renderStack(appStack, app.groups.map((group) => ({ value: group.memory, color: groupColor(group.id), label: GROUP_LABELS[group.id] })), app.memory);
  appLegend.replaceChildren(...app.groups.map((group) => {
    const swatch = el('span', 'swatch');
    swatch.style.background = groupColor(group.id);
    return el('div', 'legend-row', '', [
      swatch,
      el('span', 'name', GROUP_LABELS[group.id], [el('span', 'muted legend-count', ` · ${group.count} ${group.count === 1 ? 'process' : 'processes'}`)]),
      el('span', 'value num muted', formatPercent(group.cpu)),
      el('span', 'value num', formatBytes(group.memory)),
    ]);
  }));

  serversCount.textContent = snapshot.servers.length > 0 ? String(snapshot.servers.length) : '';
  reconcileChildren(serversList, snapshot.servers.map(serverRow));
  serversList.hidden = snapshot.servers.length === 0;
  serversEmpty.hidden = snapshot.servers.length > 0;

  const roleOf = (row: ProcessRow): 'root' | 'self' | 'other' => (row.pid === app.rootPid ? 'root' : row.label === 'Resource Monitor' && row.ppid === app.rootPid ? 'self' : 'other');
  reconcileChildren(groupsBox, app.groups.map((group) => groupBlock(group, roleOf)));
  // Folded state for jobs that ended would only grow.
  const livePids = new Set(app.groups.flatMap((group) => group.jobs.map((job) => job.pid)));
  for (const pid of openJobs) if (!livePids.has(pid)) openJobs.delete(pid);

  outsideSection.hidden = snapshot.outside.length === 0;
  reconcileChildren(outsideBox, snapshot.outside.map((row) => processRow(row, 'other')));

  // Rows no longer drawn (ended, or inside a folded group or job) are forgotten, so the set can't grow.
  const drawn = new Set([...root.querySelectorAll<HTMLElement>('[data-reveal]')].map((row) => row.dataset.reveal));
  for (const key of revealedRows) if (!drawn.has(key)) revealedRows.delete(key);

  problems = snapshot.warnings.map((warning) => WARNING_TEXT[warning]);
  updateBanner();

  // An armed Stop that is no longer drawn (its group folded, its job ended) takes its question with it.
  if (armedStop && !armedStop.button.isConnected) armedStop.disarm();
};

const showFailure = (next: PollFailure): void => {
  failure = next;
  updateBanner();
  live.textContent = 'Paused';
  live.classList.add('stale');
};

let started = false;
host.onReady((context) => {
  applyHostReady(context, document.documentElement);
  setLocale(context.locale);
  if (applyDevice(context.device) && lastSnapshot) render(lastSnapshot);
  if (context.features?.deviceStorage === true && !deviceStorage) {
    deviceStorage = true;
    void loadCollapsed();
  }
  if (started) return;
  started = true;
  ({ refresh } = startPolling(host, root, (snapshot) => {
    failure = null;
    render(snapshot);
    // Only a fresh answer is live; redrawing a kept snapshot (a fold, a new device) leaves "Paused" alone.
    live.textContent = `Live · every ${INTERVAL_SECONDS} s`;
    live.classList.remove('stale');
  }, showFailure));
});
