import { expect, test } from 'bun:test';

import { Sampler } from './sampler.ts';
import type { GpuSource } from './gpu.ts';
import type { RawProcess } from './parse.ts';
import type { ProcessSource } from './sources.ts';
import type { Gpu } from '../shared/snapshot.ts';

const MB = 1024 * 1024;

const noGpu: GpuSource = { gpu: async () => null };

const oneGpu: Gpu = {
  devices: [{ index: 0, name: 'NVIDIA GeForce RTX 5090', memoryTotal: 32 * 1024 * MB, memoryUsed: 12 * 1024 * MB, utilization: 42 }],
  memoryTotal: 32 * 1024 * MB,
  memoryUsed: 12 * 1024 * MB,
  utilization: 42,
  processes: [{ pid: 4242, name: 'python3', memory: 8 * 1024 * MB }],
};

test('a failed process read keeps the last OpenChamber numbers instead of zeros', async () => {
  let fail = false;
  let cpuSeconds = 0;
  const source: ProcessSource = {
    list: async () => {
      if (fail) throw new Error('ps timed out');
      cpuSeconds += 1;
      const rows: RawProcess[] = [
        { pid: 100, ppid: 1, name: 'OpenChamber', memory: 300 * MB, cpuSeconds },
        { pid: 200, ppid: 100, name: 'opencode', memory: 200 * MB, cpuSeconds },
      ];
      return rows;
    },
    commands: async () => new Map(),
    ports: async () => new Map(),
    memoryUsed: async () => 8 * 1024 * MB,
    close: () => undefined,
  };
  const sampler = new Sampler(source, 100, 999, noGpu);
  await sampler.sample();
  await new Promise((resolve) => setTimeout(resolve, 20));
  const good = await sampler.sample();
  expect(good.app.memory).toBe(500 * MB);
  expect(good.gpu).toBeNull();
  expect(good.history.gpu.memory).toEqual([]);
  const appPoints = good.history.app.memory.length;

  fail = true;
  const failed = await sampler.sample();
  expect(failed.warnings).toContain('processes-unavailable');
  expect(failed.app.memory).toBe(500 * MB);
  expect(failed.history.app.memory).toHaveLength(appPoints);

  fail = false;
  await new Promise((resolve) => setTimeout(resolve, 20));
  const recovered = await sampler.sample();
  // CPU still has a reading to compare with, so no process falls back to "no number".
  expect(recovered.app.groups.flatMap((group) => group.processes).every((row) => row.cpu !== null)).toBe(true);
});

test('a GPU reading lands in the snapshot and in the memory history', async () => {
  const source: ProcessSource = {
    list: async () => [{ pid: 100, ppid: 1, name: 'OpenChamber', memory: 300 * MB, cpuSeconds: 1 }],
    commands: async () => new Map(),
    ports: async () => new Map(),
    memoryUsed: async () => 8 * 1024 * MB,
    close: () => undefined,
  };
  const gpu: GpuSource = { gpu: async () => oneGpu };
  const sampler = new Sampler(source, 100, 999, gpu);
  await sampler.sample();
  await new Promise((resolve) => setTimeout(resolve, 20));
  const snapshot = await sampler.sample();
  expect(snapshot.gpu).toBe(oneGpu);
  // The first sample has no system CPU reading yet, so only the second lands in history.
  expect(snapshot.history.gpu.memory).toEqual([oneGpu.memoryUsed]);
});

test('a failed GPU read keeps the last reading', async () => {
  let fail = false;
  const source: ProcessSource = {
    list: async () => [{ pid: 100, ppid: 1, name: 'OpenChamber', memory: 300 * MB, cpuSeconds: 1 }],
    commands: async () => new Map(),
    ports: async () => new Map(),
    memoryUsed: async () => 8 * 1024 * MB,
    close: () => undefined,
  };
  const gpu: GpuSource = {
    gpu: async () => {
      if (fail) throw new Error('driver hiccup');
      return oneGpu;
    },
  };
  const sampler = new Sampler(source, 100, 999, gpu);
  await sampler.sample();
  await new Promise((resolve) => setTimeout(resolve, 20));
  const good = await sampler.sample();
  expect(good.gpu).toBe(oneGpu);

  fail = true;
  await new Promise((resolve) => setTimeout(resolve, 20));
  const failed = await sampler.sample();
  // The card keeps the last value, and the history stays aligned with the
  // system's, which keeps drawing, so the chart never shifts.
  expect(failed.gpu).toBe(oneGpu);
  expect(failed.history.gpu.memory.length).toBe(failed.history.system.memory.length);

  fail = false;
  await new Promise((resolve) => setTimeout(resolve, 20));
  const recovered = await sampler.sample();
  expect(recovered.gpu).toBe(oneGpu);
  expect(recovered.history.gpu.memory).toHaveLength(failed.history.gpu.memory.length + 1);
});
