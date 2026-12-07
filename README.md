# The Garden Gate — a point-and-click tale

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Ranger-putih/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Ranger-putih/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

An original point-and-click game for the make.fun bounty
[Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000):
one golden evening in a walled garden, one locked gate, and a gardener who
knows the way through.

## The game

Mira the gardener keeps a walled garden at golden hour. The old gate is
locked, and its keyhole is shaped like a firefly. Click the three glowing
rings to explore — the gate, the stone well, the lantern post — and use what
you carry to open the way.

- **Three hotspots, one puzzle.** Light the lantern, and the fireflies come.
  Fill the jar with their light. The brass key turns a lock shaped like a
  firefly. The gate swings open.
- **A dialogue line for every discovery.** Mira answers each click, and the
  well keeps one secret at the bottom.
- **Two objects in the inventory strip.** A brass key and a firefly jar.
  Click an object, then click a hotspot, to use it.
- **The cursor answers back.** Hover any ring, object or Mira and a label
  says what a click would do.

## Play

Serve `game/` and open it in a desktop browser — no network, no build step:

```sh
node serve.ts
# open http://localhost:8080
```

Screenshots in `screenshots/` are real renders of the game's own code
(`shots.json` maps each one to its `?shot=` scene).

## Files

- `game/` — the game: `index.html` and `src/` (config, world, render,
  input, shots, main). Plain canvas, no library, no network requests.
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` with the vendored make.fun library.
- `vendor/makefun-game.ts` — the kit's copy, unchanged.
- `screenshots/` — 4 renders of the game (cover first by name).
