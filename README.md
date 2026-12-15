# Twin Teahouse — spot the difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/qyhchy999-jpg/spot-the-difference-teahouse-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/qyhchy999-jpg/spot-the-difference-teahouse-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

[Make the best spot the difference game bounty — $100, 50 paid places](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Twin Teahouse is an original spot-the-difference game. Two near-identical
pictures sit side by side; eight details quietly disagree between them.
Click a difference in either picture and it is ringed in green on both,
while the big counter in the middle counts down how many are still hiding.

## The three scenes

1. **The Twin Teahouse** — a lantern changes colour, the moon loses a bite,
   a cup vanishes from the shelf, the scroll says a different word, the
   clock tells another time, the teapot changes its glaze, the cat gains a
   bow, and the plant blooms pink.
2. **Harbor at First Light** — a cloud swallows the sun, the lighthouse is
   repainted, the big sail swaps its emblem, an extra gull joins the flock,
   the little boat changes its flag, a barrel rolls away, the buoy changes
   colour, and the far peak loses its snow.
3. **The Observatory Garden** — a comet streaks past, the constellation
   grows a star, Saturn finds its ring, the telescope changes colour, the
   tent door opens, the apple tree fruits, the owl opens its eyes, and the
   firefly jar fills up.

Every picture is painted in code on a canvas — no image files, no fonts, no
network requests. Steam curls, waves roll, the lighthouse beam sweeps and
fireflies drift, identically in both pictures, so motion never fakes a
difference.

## How to play

- **Click** (or tap) a difference in either picture. Found differences get a
  green ring and a tick on both pictures; the header shows how many remain.
- **Score** 100 per find, plus a streak bonus that grows with consecutive
  finds. Clearing a level pays 2 points per second left on the clock.
- **Wrong clicks** cost 8 seconds and 30 points and break your streak.
- **Hints** (3 per level) pulse a gold ring around a hidden difference, for
  40 points. Press **H** or the Hint button.
- **Keyboard:** arrow keys move the gold crosshair, **Tab** switches
  picture, **Enter** guesses, **P** pauses, **R** restarts the level,
  **M** mutes, **1–3** jump to an unlocked level.
- Each level allows 4 minutes and awards 1–3 stars for few mistakes, few
  hints and time to spare. Run out of time and the ones you missed are
  ringed in dashed gold so you can learn the scene before retrying.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

No build step and no dependencies: the game is static files under `game/`
(plain ES modules on one canvas), all art is drawn in code and all sound is
synthesized with WebAudio. Screenshots live in `screenshots/` — the first by
name is the cover — and `main.ts` hands the entry in by copying `game/` and
`screenshots/` and writing `dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `game/index.html` — the page; `game/style.css` — the page shell;
  `game/src/` holds one module per job: `config.js` (levels, difference
  coordinates, rules), `draw.js` (both pictures of every scene, painted
  twice with only the eight differences flipped), `game.js` (state, rules,
  header counter, markers, cards, screenshot poses), `audio.js`
  (synthesized sounds), `main.js` (boot, input, frame loop).
- `main.ts` — the hand-in program; `serve.ts` — the local static server;
  `shots.json` — the four screenshot poses;
  `vendor/makefun-game.ts` — the kit's dossier library, unchanged.

## License

MIT — see [LICENSE](LICENSE).
