// Polls the service while the frame is on screen. A hidden frame (another
// rail tab, a folded section) asks nothing; the service samples on, keeping
// the history a reopening panel draws.
import { HostRequestError, type HostClient, type HostDevice } from '@openchamber/sdk';

import { el } from './dom.ts';
import type { Snapshot } from './snapshot.ts';

export const POLL_MS = 5_000;

export type PollFailure = 'needs-approval' | 'paused' | 'service-failed' | 'unreachable' | 'bad-answer' | 'render-failed';

export const FAILURE_TEXT: Record<PollFailure, string> = {
  'needs-approval': 'Allow the local service for Resource Monitor in Settings → Extensions.',
  paused: 'Resource Monitor is paused in Settings → Extensions.',
  'service-failed': 'The monitoring service stopped. It restarts on the next refresh.',
  unreachable: 'Could not reach the monitoring service.',
  'bad-answer': 'The monitoring service answered with something unexpected.',
  'render-failed': 'The monitoring data could not be displayed.',
};

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;

// Check the common envelope; a service kept alive across an update can omit
// newer fields, which the views handle where they use them.
const isSnapshot = (value: unknown): value is Snapshot => isRecord(value)
  && typeof value.at === 'number'
  && isRecord(value.system)
  && isRecord(value.app)
  && Array.isArray(value.app.groups)
  && Array.isArray(value.servers)
  && Array.isArray(value.outside)
  && isRecord(value.history);

const failureOf = (error: unknown): PollFailure => {
  if (!(error instanceof HostRequestError)) return 'unreachable';
  if (error.code === 'NO_SERVICE' || error.code === 'NOT_GRANTED') return 'needs-approval';
  if (error.code === 'DISABLED') return 'paused';
  if (error.code === 'SERVICE_FAILED') return 'service-failed';
  return 'unreachable';
};

export type StopRequest = { kind: 'job'; pid: number; name: string } | { kind: 'terminals' };

/** Asks the service to stop a job or everything in the terminal; true when it did. */
export const requestStop = async (host: HostClient, target: StopRequest): Promise<boolean> => {
  try {
    const result = await host.serviceRequest({ method: 'POST', path: '/stop', body: JSON.stringify(target) });
    return result.status === 200;
  } catch {
    return false;
  }
};

let opensLocalPorts = true;

/**
 * Follows the frame's device: in the mobile app `localhost` is the phone itself, so a port can't
 * be opened there and shows as a label. A host without `device` is a desktop with a mouse.
 * True when ports change between links and labels, so drawn ones need redrawing.
 */
export const applyDevice = (device: HostDevice | undefined): boolean => {
  const opens = (device?.formFactor ?? 'desktop') === 'desktop';
  document.documentElement.dataset.pointer = device?.pointer ?? 'fine';
  // The home indicator's strip, which a phone's workspace tab leaves to the frame.
  const bottom = device?.insets?.bottom;
  const inset = typeof bottom === 'number' && Number.isFinite(bottom) && bottom > 0 ? Math.min(bottom, 200) : 0;
  document.documentElement.style.setProperty('--safe-bottom', `${inset}px`);
  if (opens === opensLocalPorts) return false;
  opensLocalPorts = opens;
  return true;
};

/** A dev server's port: a click opens it, in the desktop app beside the chat. */
export const portButton = (host: HostClient, port: number): HTMLElement => {
  if (!opensLocalPorts) {
    const label = el('span', 'port static', `:${port}`);
    label.dataset.key = `port-label:${port}`;
    return label;
  }
  const button = el('button', 'port', `:${port}`);
  button.type = 'button';
  // reconcileChildren keeps the first button's click handler, so a reused button must open the same port.
  button.dataset.key = `port:${port}`;
  button.title = `Open http://localhost:${port}`;
  button.addEventListener('click', (event) => {
    event.stopPropagation();
    void host.openUrl(`http://localhost:${port}`).catch(() => undefined);
  });
  return button;
};

export const isOnScreen = (root: HTMLElement): boolean => !document.hidden && root.getBoundingClientRect().width > 0;

export const startPolling = (
  host: HostClient,
  root: HTMLElement,
  onSnapshot: (snapshot: Snapshot) => void,
  onFailure: (failure: PollFailure) => void,
): { refresh: () => void } => {
  let inflight = false;
  const poll = async (): Promise<void> => {
    if (inflight || !isOnScreen(root)) return;
    inflight = true;
    try {
      const result = await host.serviceRequest({ method: 'GET', path: '/snapshot' });
      let body: unknown;
      try {
        body = JSON.parse(result.body);
      } catch {
        body = null;
      }
      if (result.status === 200 && isSnapshot(body)) {
        try {
          onSnapshot(body);
        } catch (error) {
          console.error('Resource Monitor could not render the snapshot:', error);
          onFailure('render-failed');
        }
      } else onFailure(result.status === 200 ? 'bad-answer' : 'service-failed');
    } catch (error) {
      onFailure(failureOf(error));
    } finally {
      inflight = false;
    }
  };
  void poll();
  setInterval(() => { void poll(); }, POLL_MS);
  // Coming back on screen refreshes at once instead of after the next tick.
  // Only the hidden-to-shown change counts: every render resizes the root.
  let shown = isOnScreen(root);
  const onVisibility = (): void => {
    const next = isOnScreen(root);
    if (next && !shown) void poll();
    shown = next;
  };
  document.addEventListener('visibilitychange', onVisibility);
  new ResizeObserver(onVisibility).observe(document.documentElement);
  return { refresh: () => { void poll(); } };
};
