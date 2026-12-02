# Resource Monitor for OpenChamber

See what your machine is doing and how much of it OpenChamber takes: CPU and memory for the whole system, for OpenChamber and OpenCode with everything they started, and for the dev servers running under them; on machines with NVIDIA GPUs, the cards' video memory and compute load as well, and the processes holding it.

The rail panel has live CPU, memory and, where an NVIDIA GPU is present, video memory and compute charts and OpenChamber's footprint split into the app, OpenCode, and the built-in terminal. What an agent or the terminal started is shown as jobs: one row per command (`bun run dev`, `claude`) with the CPU, memory and ports of everything under it, folded by default; unfold one to see the processes in it worth a look. Dev servers are listed with their ports, who started them, and what they cost; a click on a port opens it. A short readout in the chat's Work Status panel shows the same numbers at a glance. OpenChamber versions that draw extension sections themselves build it from the service's `/status` answer, with no page of its own; older ones load `status/index.html`.

Stop on a dev server or a terminal job ends that command with everything it started, so a watcher can't start the server again. Stop all in the Terminal group ends everything running in the terminal and project actions and keeps the tabs open. The service decides what Stop may touch on a fresh read of the tree: OpenChamber itself, the OpenCode server, idle shells, and an agent's job that serves no port (a provider CLI, an MCP server) are refused whatever the panel asks. Processes get SIGTERM, and SIGKILL three seconds later if they are still there; on Windows, `taskkill /T` and then `/F`.

## Install

In OpenChamber, open Settings → Integrations and press Install on the Resource Monitor card, or add this repository's Git URL in Settings → Extensions. Approve the local service when asked: the numbers come from a small process OpenChamber starts next to the panel.

Web and desktop, on macOS, Linux and Windows. From OpenChamber 2.7.1 the phone shows it too, for the server it connects to: the panel as a tab of the workspace, the readout in the Work status tab. The panel's charts read on touch and drag sideways to scrub, a tap on a row shows its process ID and full command, and its ports are labels there, since `localhost` on a phone is the phone. The Work status readout is drawn by the app, which doesn't tell the service what device is looking, so on the phone its port chips still open the phone's own `localhost`. VS Code doesn't load extensions.

## How it finds OpenChamber's processes

OpenChamber starts the extension's service itself, so the service's parent process is the app: the Electron main process on desktop, the server for `openchamber serve`. Everything under that process is OpenChamber's. OpenCode is the `opencode` child, and the shells under it belong to agents. Processes the app runs in a terminal of their own (the built-in terminal and project actions, even after the shell exec'd into the command) are the terminal group. A process under OpenCode or the terminal that listens on a TCP port is a dev server; OpenCode's own server isn't. The app's other children, such as other extensions' services, listen on ports too and stay in its process list.

Some processes leave the tree. A server that daemonizes itself, or a container started with `docker compose up -d`, belongs to another parent and isn't shown. OpenCode started outside OpenChamber, such as a TUI in another terminal or an external OpenCode server you connected to, is listed separately, and the dev servers its agents start aren't detected.

When the connected OpenChamber runs on another machine, the monitor shows that machine, where OpenCode and its dev servers actually run.

## What the numbers mean

- CPU is a share of the whole machine on every row: all logical cores together are 100%. On a 16-core machine, OpenCode keeping eight cores busy reads 50%. Activity Monitor and `top` count 100% per core, so their numbers run higher.
- Memory is resident memory. Pages several processes share, such as Electron's, count in each of them, so the app's total runs a little high.
- System memory in use is counted the way the OS's own monitor does: app memory, wired and compressed on macOS, total minus available on Linux, used physical memory on Windows.
- Video memory is what the NVIDIA driver reports as in use, summed over all of the machine's cards; the compute share is the busiest card's. The card lists up to five processes holding video memory, biggest first, each with its share of all the cards' video memory; one OpenChamber started is marked with its group (OpenChamber, OpenCode, Terminal). Memory and video memory turn to the theme's warning colour from 90% on. Only processes with a GPU context are listed, so memory held by the display server for example counts in the total but not in the list; when no process lists itself, the card has no process rows.

## Where the numbers come from

| | Processes | Ports | Memory | GPU |
| --- | --- | --- | --- | --- |
| macOS | `ps` | `lsof` | `vm_stat` | `nvidia-smi` |
| Linux | `/proc` | `/proc/net/tcp` and each process's sockets | `/proc/meminfo` | `nvidia-smi` |
| Windows | one PowerShell kept running (`Get-CimInstance Win32_Process`) | `netstat -ano` | Node's `os` | `nvidia-smi` |

Machines without an NVIDIA GPU, or whose driver does not answer, show no GPU card or line at all. When nothing with a GPU context is running, the card simply has no process rows; a failed read of the process list keeps the card's own numbers and is asked again next sample.

Sampling runs every 5 seconds for the whole life of the service, whether a panel is on screen or not, so a panel opens on the hour of history the service has kept. Listening ports refresh when the watched process IDs change and every 60 seconds while they stay the same. Stop checks listening ports again before ending an agent's job. Sampling stops only when OpenChamber ends the service, and so does the PowerShell helper on Windows.

## Build

```bash
bun install
bun run build   # writes panel/main.js, status/main.js and service/main.js
bun run test
bun run typecheck
```

The built files are committed: OpenChamber installs extensions without building them. Bump `version` in `package.json` to ship an update through Git.

## License

MIT
