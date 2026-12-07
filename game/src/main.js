// Boot and the one loop: clicks are read every frame, the world advances in
// fixed 1/60 s steps, and the renderer paints what is there. The game moves
// between three screens: title, play and end.
//
// ?shot=gate|well|lantern|open stages that scene instead of running the loop,
// paints it twice and sets window.__shotReady for a screenshot.
import { STEP } from './config.js';
import { createWorld } from './world.js';
import { createInput } from './input.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const world = createWorld();
const renderer = createRenderer(canvas);

function runShot(name) {
  const screen = stageShot(name, world);
  let painted = 0;
  function paint() {
    world.tick(STEP);
    renderer.draw(world, screen, world.state.time, null);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas);
  let screen = 'title';
  let last = performance.now();
  let accumulator = 0;

  function announce(message) {
    status.textContent = message;
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.25);
    last = now;
    accumulator += dt;
    while (accumulator >= STEP) {
      world.tick(STEP);
      accumulator -= STEP;
    }
    for (const click of input.takeClicks()) {
      if (screen === 'title') {
        screen = 'play';
        announce('Playing. Click a glowing ring to explore.');
      } else if (world.click(click.x, click.y)) {
        announce(world.state.line);
        screen = world.state.screen;
      }
    }
    renderer.draw(world, screen, world.state.time, input.hover);
  }

  announce('The Garden Gate. Click to begin.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
