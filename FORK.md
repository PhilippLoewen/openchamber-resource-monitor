# Fork notes

This is `PhilippLoewen/openchamber-resource-monitor`, a fork of `openchamber/openchamber-resource-monitor`. Upstream is merged in, never rebased or cherry-picked, so each sync only brings what is new since the last merge.

## Remotes

- `origin`: the fork, `https://github.com/PhilippLoewen/openchamber-resource-monitor.git`; push here.
- `upstream`: `https://github.com/openchamber/openchamber-resource-monitor.git`; fetch only.

## Syncing upstream

```bash
git fetch upstream
git merge --no-ff upstream/main
# resolve src/ only; the bundles are generated:
bun run build
bun run typecheck
bun run test
git add -A && git commit
```

Resolve `panel/main.js`, `status/main.js` and `service/main.js` by rebuilding, never by hand. Bump `version` in `package.json` above both the fork's and upstream's last version so OpenChamber offers the update.

## Where the fork differs on purpose

Keep these when upstream touches the same code:

- **NVIDIA GPU** (`src/service/gpu.ts`, GPU card in the panel, GPU line in both Work Status views). Upstream has no GPU support; `Snapshot.gpu` and `history.gpu` are fork-only.
- **Sampling never idles.** The service samples every `SAMPLE_INTERVAL_MS` for its whole life and keeps an hour (`HISTORY_POINTS`). Upstream stops 20 s after the last view and keeps three minutes; its `Sampler.reset()` and `ensureRunning`/`lastRequestAt` are dropped here.
- **Host-drawn chart length.** `/status` sends at most 120 chart points (the SDK's `GUEST_STATUS_VIEW_CHART_POINTS_MAX`), the newest ten minutes, because the host rejects the whole answer otherwise.
- **Row reuse** uses `reconcileChildren` in `src/shared/dom.ts` (keyed by `data-key`, copies attributes and text into the existing node). Upstream's `reconcile`/`Keyed` helper is not used. A control whose click handler depends on its data needs a `data-key` that changes with that data (see `portButton`).
- **Charts** keep the adaptive window (`spanFor`, two-minute minimum), keyboard and screen-reader support, and `placeTip` for the hover label.
- **Phone.** Upstream's `ea43f7f` and the fork's `ad8d207` built the phone panel separately; the fork's is kept. The touch layout follows `ready.device` (`applyDevice` sets `data-pointer` and `--safe-bottom`), ports are labels where `localhost` is the phone, and a touch on a chart reads while held instead of pinning. From upstream it takes the tap that reveals a row's tooltip text (kept across polls in `revealedRows`), the short "Stop?" on a tap, and the bottom safe area.
- **Styles** are in `rem`, with focus rings and reduced-motion, reduced-transparency and high-contrast rules.
