// The machine's NVIDIA GPUs, read from nvidia-smi on every sample. A missing
// binary is remembered so we stop asking; a driver failure or an empty answer
// is not, so the source recovers the moment the driver does.
import { parseNvidiaSmi, parseNvidiaSmiApps, type RawGpuProcess } from './parse.ts';
import { run } from './sources.ts';
import type { Gpu, GpuDevice } from '../shared/snapshot.ts';

const QUERY = '--query-gpu=index,name,memory.total,memory.used,memory.free,utilization.gpu';
/** Processes with a compute context and how much video memory each holds. */
const APPS_QUERY = '--query-compute-apps=pid,process_name,used_memory';
const FORMAT = '--format=csv,noheader,nounits';

/** How many of the biggest holders the card lists. */
const MAX_GPU_PROCESSES = 5;

/** A reading as the driver gives it; the sampler adds which processes are OpenChamber's. */
export type GpuReading = Omit<Gpu, 'processes'> & { processes: RawGpuProcess[] };

export interface GpuSource {
  /** The machine's GPUs; `null` when there is none we can read. */
  gpu(): Promise<GpuReading | null>;
}

const topProcesses = (processes: RawGpuProcess[]): RawGpuProcess[] =>
  [...processes].sort((a, b) => b.memory - a.memory).slice(0, MAX_GPU_PROCESSES);

export const createGpuSource = (): GpuSource => {
  let binaryMissing = false;
  return {
    async gpu() {
      if (binaryMissing) return null;
      let devices: GpuDevice[];
      try {
        devices = parseNvidiaSmi(await run('nvidia-smi', [QUERY, FORMAT]));
      } catch (error) {
        // execFile reports a missing binary with ENOENT; that won't change.
        // Anything else (driver not up, timeout) is asked again next sample.
        if (error instanceof Error && 'code' in error && error.code === 'ENOENT') binaryMissing = true;
        return null;
      }
      if (devices.length === 0) return null;
      // The card's own numbers stand on their own: a transient failure of the
      // second read leaves this sample without a process list and is retried.
      let processes: RawGpuProcess[];
      try {
        processes = parseNvidiaSmiApps(await run('nvidia-smi', [APPS_QUERY, FORMAT]));
      } catch {
        processes = [];
      }
      return {
        devices,
        memoryTotal: devices.reduce((sum, device) => sum + device.memoryTotal, 0),
        memoryUsed: devices.reduce((sum, device) => sum + device.memoryUsed, 0),
        utilization: devices.reduce<Gpu['utilization']>((busiest, device) => {
          if (device.utilization === null) return busiest;
          return busiest === null ? device.utilization : Math.max(busiest, device.utilization);
        }, null),
        processes: topProcesses(processes),
      };
    },
  };
};
