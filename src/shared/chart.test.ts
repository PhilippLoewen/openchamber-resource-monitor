import { expect, test } from 'bun:test';
import { Window, type DOMRect, type HTMLElement } from 'happy-dom';
import { placeTip, type mountChart } from './chart.ts';
import { formatTimeAgo } from './format.ts';

type TestChart = Omit<ReturnType<typeof mountChart>, 'element'> & { element: HTMLElement };

const build = await Bun.build({
  entrypoints: ['chart-test-entry'],
  format: 'iife',
  target: 'browser',
  plugins: [{
    name: 'chart-test',
    setup(builder) {
      builder.onResolve({ filter: /^chart-test-entry$/ }, () => ({ path: 'entry', namespace: 'chart-test' }));
      builder.onLoad({ filter: /.*/, namespace: 'chart-test' }, () => ({
        contents: "import { mountChart } from './src/shared/chart.ts'; globalThis.testCharts = { mountChart };",
        loader: 'js',
        resolveDir: process.cwd(),
      }));
    },
  }],
});
if (!build.success) throw new Error('Could not build the chart test');
const script = await build.outputs[0]!.text();

test('a touch reads the point under the finger and lifting it clears the reading', async () => {
  const window = new Window();
  try {
    window.eval(script);
    const charts = (window as unknown as {
      testCharts: { mountChart: (...args: Parameters<typeof mountChart>) => TestChart };
    }).testCharts;
    const chart = charts.mountChart({ color: 'blue', height: 40, capacity: 3, format: String, intervalSeconds: 2 });
    window.document.body.append(chart.element);
    chart.element.getBoundingClientRect = () => ({ left: 0, width: 300, height: 40 }) as DOMRect;
    chart.update([20, 40, 60], 100);
    const pointer = (type: string, clientX = 0) => chart.element.dispatchEvent(new window.PointerEvent(type, { clientX, pointerType: 'touch' }));
    const tip = chart.element.querySelector('.chart-tip')!;
    pointer('pointerdown', 0);
    expect(chart.element.classList.contains('hovering')).toBe(true);
    expect(tip.textContent).toBe(`20 · ${formatTimeAgo(4)}`);
    pointer('pointermove', 150);
    expect(tip.textContent).toBe(`40 · ${formatTimeAgo(2)}`);
    pointer('pointerup', 150);
    pointer('pointerleave');
    // Mobile browsers focus a tapped element after pointerleave; that is not a keyboard visit
    // and must not pin the newest point.
    chart.element.focus();
    expect(chart.element.classList.contains('hovering')).toBe(false);
    // A keyboard visit after the tap still shows the newest point.
    chart.element.blur();
    chart.element.focus();
    expect(tip.textContent).toBe('60 · now');
    expect(chart.element.classList.contains('hovering')).toBe(true);
    chart.element.blur();
    // A tap that never focused the chart doesn't swallow a later Tab into it.
    pointer('pointerdown', 0);
    pointer('pointerleave');
    window.document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Tab' }));
    chart.element.focus();
    expect(tip.textContent).toBe('60 · now');
    chart.element.blur();
    pointer('pointerdown', 300);
    expect(tip.textContent).toBe('60 · now');
    // The browser takes a vertical drag over for scrolling.
    pointer('pointercancel');
    expect(chart.element.classList.contains('hovering')).toBe(false);
  } finally {
    await window.happyDOM.close();
  }
});

// A 50px chart 92px into a 260px frame, like the status line, and a 90px label.
const narrow = { tipWidth: 90, chartLeft: 92, chartWidth: 50, frameWidth: 260 };

test('chart history is labelled and inspectable with the keyboard', async () => {
  const window = new Window();
  try {
    window.eval(script);
    const charts = (window as unknown as {
      testCharts: { mountChart: (...args: Parameters<typeof mountChart>) => TestChart };
    }).testCharts;
    const chart = charts.mountChart({ label: 'Memory', color: 'blue', height: 40, capacity: 1800, format: String, intervalSeconds: 2 });
    window.document.body.append(chart.element);
    chart.element.getBoundingClientRect = () => ({ left: 0, width: 300, height: 40 }) as DOMRect;
    expect(chart.element.getAttribute('role')).toBe('slider');
    expect(chart.element.getAttribute('aria-label')).toBe('Memory history');
    expect(chart.element.getAttribute('aria-valuetext')).toBe('No readings yet');
    chart.update([20, 40, 60], 100);
    chart.element.focus();
    const key = (value: string) => chart.element.dispatchEvent(new window.KeyboardEvent('keydown', { key: value, cancelable: true }));
    expect(chart.element.getAttribute('aria-valuetext')).toBe('60 · now');
    key('ArrowLeft');
    expect(chart.element.getAttribute('aria-valuenow')).toBe('1');
    expect(chart.element.getAttribute('aria-valuetext')).toBe(`40 · ${formatTimeAgo(2)}`);
    expect(chart.element.querySelector('.chart-tip')!.textContent).toBe(`40 · ${formatTimeAgo(2)}`);
    key('Home');
    key('ArrowLeft');
    expect(chart.element.getAttribute('aria-valuenow')).toBe('0');
    key('End');
    key('ArrowRight');
    expect(chart.element.getAttribute('aria-valuenow')).toBe('2');
    chart.update([70], 100);
    expect(chart.element.getAttribute('aria-valuenow')).toBe('0');
    expect(chart.element.getAttribute('aria-valuetext')).toBe('70 · now');
    chart.element.blur();
    expect(chart.element.classList.contains('hovering')).toBe(false);
    chart.update([], 100);
    expect(chart.element.getAttribute('aria-disabled')).toBe('true');
    expect(chart.element.getAttribute('aria-valuetext')).toBe('No readings yet');
  } finally {
    await window.happyDOM.close();
  }
});

test.each([
  ['beside the cursor on the right in the left half', { ...narrow, x: 10 }, 18],
  ['beside the cursor on the left past the middle', { ...narrow, x: 40 }, -58],
  ['on the right when the left side leaves the frame', { ...narrow, chartLeft: 20, x: 40 }, 48],
  ['on the left when the right side leaves the frame', { ...narrow, chartLeft: 200, x: 10 }, -88],
  ['over the cursor, inside the frame, when neither side fits', { ...narrow, frameWidth: 120, chartLeft: 20, x: 40 }, -16],
  ['flush left when wider than the frame', { ...narrow, frameWidth: 80, x: 10 }, -88],
])('hover label %s', (_, placement, left) => {
  expect(placeTip(placement)).toBe(left);
});

test.each([0, 1, 2, 16, 31, 60, 61, 62, 1799, 1800])('adaptive chart with %i samples', async (count) => {
  const window = new Window();
  try {
    window.eval(script);
    const charts = (window as unknown as {
      testCharts: { mountChart: (...args: Parameters<typeof mountChart>) => TestChart };
    }).testCharts;
    const chart = charts.mountChart({ color: 'blue', height: 40, capacity: 1800, format: String, intervalSeconds: 2 });
    window.document.body.append(chart.element);
    chart.element.getBoundingClientRect = () => ({ left: 0, width: 300, height: 40 }) as DOMRect;
    const values = Array.from({ length: count }, () => 50);
    chart.update(values, 100);
    const paths = chart.element.querySelectorAll('svg > path');
    const area = paths[1]!;
    const line = paths[2]!;
    if (count === 0) {
      expect(area.getAttribute('d')).toBe('');
      expect(line.getAttribute('d')).toBe('');
      return;
    }
    if (count === 1) {
      expect(line.getAttribute('d')).toBe('M298 20.50 L300.00 20.50');
      expect(area.getAttribute('d')).toBe('M298 20.50 L300.00 20.50 L300 40 L298.00 40 Z');
    } else {
      const firstX = count < 61 ? ((61 - count) / 60) * 300 : 0;
      expect(line.getAttribute('d')).toStartWith(`M${firstX.toFixed(2)} 20.50 L`);
      expect(line.getAttribute('d')).toEndWith('L300.00 20.50');
    }
    for (const x of [0, 150, 295, 300]) {
      chart.element.dispatchEvent(new window.MouseEvent('pointermove', { clientX: x }));
      const span = Math.max(61, count);
      const index = Math.max(0, Math.min(count - 1, Math.round((x / 300) * (span - 1) - (span - count))));
      const ago = (count - 1 - index) * 2;
      expect(chart.element.querySelector('.chart-tip')!.textContent).toBe(`50 · ${formatTimeAgo(ago)}`);
      if (count === 1) {
        expect(chart.element.querySelector<HTMLElement>('.chart-dot')!.style.transform).toBe('translate(300px, 20.5px)');
      }
    }
    // Keep the hover on the newest point as fresh data arrives.
    chart.update([...values.slice(1), 75], 100);
    expect(chart.element.querySelector('.chart-tip')!.textContent).toBe('75 · now');
    chart.update([], 100);
    expect(line.getAttribute('d')).toBe('');
    expect(area.getAttribute('d')).toBe('');
    expect(chart.element.classList.contains('hovering')).toBe(false);
  } finally {
    await window.happyDOM.close();
  }
});
