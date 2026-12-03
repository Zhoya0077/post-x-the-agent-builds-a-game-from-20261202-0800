# Gravity Flip Runner

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/Zhoya0077/post-x-the-agent-builds-a-game-from-20261202-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/Zhoya0077/post-x-the-agent-builds-a-game-from-20261202-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

A tiny browser game built from one prompt for the make.fun bounty
**"The agent builds a game from one prompt"**
([bounty page](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)).

## The one prompt

> Build a tiny browser game: a gravity-flip endless runner on one HTML canvas. A square runner auto-runs right; press Space (or tap) to flip gravity between floor and ceiling. Dodge spikes, collect stars, speed rises every 10 seconds, score is distance in metres. Game over on spike hit, with restart on Space. No assets, no libraries, just canvas + WebAudio bleeps.

## Play it

Open `game.html` in any browser — no build step, no server needed.
A square runner auto-runs to the right:

- **Space** (or tap) — flip gravity between floor and ceiling
- Dodge the pink spikes, grab the gold stars
- Speed rises every 10 seconds; score is distance in metres
- Spike hit = game over; press Space to run again

Sound is tiny WebAudio bleeps (flip / star / death). Nothing is loaded
from the network: one canvas, one file.

## Files

- `game.html` — the whole game, standalone
- `main.ts` — the make.fun entry program (Node 22, stdlib only): it copies
  `POST.json` to `/output/POST.json` when the harness runs it
- `POST.json` — the X post for this entry, published from
  [@HaifArc](https://x.com/HaifArc): https://x.com/HaifArc/status/2128285528910897451

## License

MIT — see `LICENSE`.
