// Twin Teahouse — boot, input plumbing and the frame loop.
//
// The canvas is a fixed 1280 x 720 stage scaled by CSS; clicks are mapped
// back into stage coordinates here so game.js never thinks about pixels on
// screen. A ?shot=<pose> query puts the game into one of its deterministic
// screenshot poses (see pose() in game.js) with the clock frozen.

import { VIEW } from "./config.js";
import { createGame } from "./game.js";

const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const game = createGame();

const params = new URLSearchParams(window.location.search);
const shot = params.get("shot");
const shotNow = 10; // frozen clock for screenshots: same frame every time
if (shot) game.pose(shot, shotNow);

function stagePoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW.width,
    y: ((event.clientY - rect.top) / rect.height) * VIEW.height,
  };
}

canvas.addEventListener("pointerdown", (event) => {
  canvas.focus();
  const p = stagePoint(event);
  game.click(p.x, p.y, performance.now() / 1000);
});

canvas.addEventListener("keydown", (event) => {
  const handled = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown",
    "Tab", "Enter", " "];
  if (handled.includes(event.key)) event.preventDefault();
  game.key(event.key, performance.now() / 1000);
});

// Also accept keys when the canvas has not been clicked yet.
window.addEventListener("keydown", (event) => {
  if (document.activeElement === canvas) return;
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Tab", " "]
    .includes(event.key)) event.preventDefault();
  game.key(event.key, performance.now() / 1000);
});

function frame() {
  const now = shot ? shotNow : performance.now() / 1000;
  game.tick(now);
  game.render(ctx, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
