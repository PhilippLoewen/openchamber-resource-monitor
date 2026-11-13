// A small live area chart in SVG. The time window starts at two minutes,
// expands with the available history up to capacity, then rolls forward.
import { formatTimeAgo } from './format.ts';

const SVG = 'http://www.w3.org/2000/svg';
const WIDTH = 300;

let gradientSeq = 0;

const svgNode = <K extends keyof SVGElementTagNameMap>(name: K, attributes: Record<string, string | number>): SVGElementTagNameMap[K] => {
  const node = document.createElementNS(SVG, name);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
  return node;
};

export interface ChartOptions {
  label?: string;
  color: string;
  height: number;
  /** The most points shown at once. */
  capacity: number;
  /** Shown on hover for a point. */
  format: (value: number) => string;
  /** Seconds between points, for the hover's "12s ago". */
  intervalSeconds: number;
  /** Opacity of the fill at the top; a value that stays high, like memory, wants a lighter fill. */
  fillOpacity?: number;
}

export interface ChartHandle {
  element: HTMLElement;
  update: (values: readonly number[], max: number) => void;
  /** Recolours the line and its fill, for a series that turns to the warning colour. */
  setColor: (color: string) => void;
}

export interface TipPlacement {
  /** The cursor, from the chart's left edge. */
  x: number;
  tipWidth: number;
  /** The chart's left edge in the frame. */
  chartLeft: number;
  chartWidth: number;
  frameWidth: number;
}

/**
 * The hover label's left edge, from the chart's left edge. It sits beside the cursor, on the left
 * past the middle, and takes the other side when its own does not fit the frame. It may overhang a
 * narrow chart; only when neither side fits is it pushed back inside the frame, over the cursor.
 */
export const placeTip = ({ x, tipWidth, chartLeft, chartWidth, frameWidth }: TipPlacement): number => {
  const minimum = 4 - chartLeft;
  const maximum = frameWidth - 4 - chartLeft - tipWidth;
  const right = x + 8;
  const left = x - 8 - tipWidth;
  const [preferred, other] = x > chartWidth / 2 ? [left, right] : [right, left];
  const fits = (position: number): boolean => position >= minimum && position <= maximum;
  if (fits(preferred)) return preferred;
  if (fits(other)) return other;
  return Math.max(minimum, Math.min(maximum, preferred));
};

export const mountChart = (options: ChartOptions): ChartHandle => {
  const element = document.createElement('div');
  element.className = 'chart';
  element.tabIndex = 0;
  element.setAttribute('role', 'slider');
  element.setAttribute('aria-label', `${options.label ?? 'Resource'} history`);
  element.setAttribute('aria-orientation', 'horizontal');
  element.setAttribute('aria-description', 'Use arrow keys to inspect readings, Home for the oldest and End for the newest.');
  element.setAttribute('aria-valuemin', '0');
  element.style.height = `${options.height / 14}rem`;
  const height = options.height;
  const svg = svgNode('svg', { viewBox: `0 0 ${WIDTH} ${height}`, preserveAspectRatio: 'none', 'aria-hidden': 'true' });
  const id = `fill-${++gradientSeq}`;
  const defs = svgNode('defs', {});
  const gradient = svgNode('linearGradient', { id, x1: 0, x2: 0, y1: 0, y2: 1 });
  const stops = [
    svgNode('stop', { offset: '0%', 'stop-color': options.color, 'stop-opacity': options.fillOpacity ?? 0.32 }),
    svgNode('stop', { offset: '100%', 'stop-color': options.color, 'stop-opacity': 0.02 }),
  ];
  gradient.append(...stops);
  defs.append(gradient);
  const grid = svgNode('path', { d: '', class: 'chart-grid' });
  const area = svgNode('path', { d: '', fill: `url(#${id})` });
  const line = svgNode('path', { d: '', fill: 'none', stroke: options.color, 'stroke-width': 1.5, 'vector-effect': 'non-scaling-stroke', 'stroke-linejoin': 'round' });
  svg.append(defs, grid, area, line);
  const cursor = document.createElement('div');
  cursor.className = 'chart-cursor';
  const dot = document.createElement('div');
  dot.className = 'chart-dot';
  dot.style.background = options.color;
  const tip = document.createElement('div');
  tip.className = 'chart-tip';
  tip.setAttribute('aria-hidden', 'true');
  element.append(svg, cursor, dot, tip);

  let values: readonly number[] = [];
  let max = 1;
  let hoverIndex: number | null = null;
  let pointerX: number | null = null;
  let keyboardIndex: number | null = null;

  const minimumPoints = Math.ceil(120 / options.intervalSeconds) + 1;
  const spanFor = (count: number): number => Math.min(options.capacity, Math.max(minimumPoints, count));
  const xOf = (index: number, count: number): number => {
    const span = spanFor(count);
    return ((span - count + index) / Math.max(1, span - 1)) * WIDTH;
  };
  const yOf = (value: number): number => {
    const top = 2;
    return height - 1 - (Math.min(value, max) / max) * (height - 1 - top);
  };

  const drawHover = (): void => {
    const selected = hoverIndex ?? values.length - 1;
    element.setAttribute('aria-valuemax', String(Math.max(0, values.length - 1)));
    element.setAttribute('aria-valuenow', String(Math.max(0, selected)));
    element.setAttribute('aria-disabled', String(values.length === 0));
    element.setAttribute('aria-valuetext', values[selected] === undefined ? 'No readings yet' : `${options.format(values[selected]!)} · ${formatTimeAgo((values.length - 1 - selected) * options.intervalSeconds)}`);
    const value = hoverIndex === null ? undefined : values[hoverIndex];
    if (hoverIndex === null || value === undefined) {
      element.classList.remove('hovering');
      return;
    }
    element.classList.add('hovering');
    const box = element.getBoundingClientRect();
    const x = (xOf(hoverIndex, values.length) / WIDTH) * box.width;
    const y = (yOf(value) / height) * box.height;
    cursor.style.transform = `translateX(${x}px)`;
    dot.style.transform = `translate(${x}px, ${y}px)`;
    const ago = (values.length - 1 - hoverIndex) * options.intervalSeconds;
    tip.textContent = `${options.format(value)} · ${formatTimeAgo(ago)}`;
    const left = placeTip({ x, tipWidth: tip.offsetWidth, chartLeft: box.left, chartWidth: box.width, frameWidth: document.documentElement.clientWidth });
    tip.style.left = `${left}px`;
  };

  const hoverAt = (clientX: number): void => {
    if (values.length === 0) {
      hoverIndex = null;
      drawHover();
      return;
    }
    const box = element.getBoundingClientRect();
    const span = spanFor(values.length);
    const position = ((clientX - box.left) / box.width) * (span - 1);
    const index = Math.round(position - (span - values.length));
    hoverIndex = Math.min(values.length - 1, Math.max(0, index));
    drawHover();
  };
  // A finger has no hover: touching the chart reads the point under it, a sideways drag scrubs
  // (vertical drags still scroll, see touch-action), and lifting it clears the reading.
  const pointAt = (event: PointerEvent): void => {
    pointerX = event.clientX;
    hoverAt(event.clientX);
  };
  // Focus from a tap or click is not a keyboard visit: it must not pin the newest reading once the pointer leaves.
  // On touch, focus comes after pointerleave, so only blur or a key press clears the mark: a Tab
  // into the chart is a keyboard visit even when a tap never focused it.
  let focusFromPointer = false;
  document.addEventListener('keydown', () => { focusFromPointer = false; }, true);
  const release = (): void => {
    pointerX = null;
    hoverIndex = keyboardIndex;
    drawHover();
  };
  element.addEventListener('pointerdown', (event) => {
    focusFromPointer = true;
    pointAt(event);
  });
  element.addEventListener('pointermove', pointAt);
  element.addEventListener('pointerleave', release);
  element.addEventListener('pointercancel', release);
  element.addEventListener('focus', () => {
    if (focusFromPointer) return;
    keyboardIndex = values.length > 0 ? values.length - 1 : null;
    hoverIndex = keyboardIndex;
    drawHover();
  });
  element.addEventListener('blur', () => {
    focusFromPointer = false;
    keyboardIndex = null;
    if (pointerX === null) hoverIndex = null;
    drawHover();
  });
  element.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key) || values.length === 0) return;
    event.preventDefault();
    const current = keyboardIndex ?? values.length - 1;
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? values.length - 1 : current + (event.key === 'ArrowLeft' || event.key === 'ArrowDown' ? -1 : 1);
    keyboardIndex = Math.max(0, Math.min(values.length - 1, next));
    hoverIndex = keyboardIndex;
    pointerX = null;
    drawHover();
  });

  const update = (nextValues: readonly number[], nextMax: number): void => {
    values = nextValues;
    max = nextMax > 0 ? nextMax : 1;
    grid.setAttribute('d', [0.25, 0.5, 0.75].map((share) => `M0 ${height * share} H${WIDTH}`).join(' '));
    if (values.length === 0) {
      area.setAttribute('d', '');
      line.setAttribute('d', '');
    } else {
      const points = values.map((value, index) => `${xOf(index, values.length).toFixed(2)} ${yOf(value).toFixed(2)}`);
      const single = values.length === 1;
      const path = single ? `M${xOf(0, 1) - 2} ${points[0]?.split(' ')[1]} L${points[0]}` : `M${points.join(' L')}`;
      line.setAttribute('d', path);
      const first = single ? xOf(0, 1) - 2 : xOf(0, values.length);
      area.setAttribute('d', `${path} L${WIDTH} ${height} L${first.toFixed(2)} ${height} Z`);
    }
    // A new point arrived under a still pointer: read the point now under it.
    if (pointerX !== null) hoverAt(pointerX);
    else {
      if (keyboardIndex !== null) keyboardIndex = values.length > 0 ? Math.min(keyboardIndex, values.length - 1) : null;
      hoverIndex = keyboardIndex;
      drawHover();
    }
  };

  let color = options.color;
  const setColor = (next: string): void => {
    if (next === color) return;
    color = next;
    line.setAttribute('stroke', next);
    dot.style.background = next;
    for (const stop of stops) stop.setAttribute('stop-color', next);
  };

  drawHover();
  return { element, update, setColor };
};
