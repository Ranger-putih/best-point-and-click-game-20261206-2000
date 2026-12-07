// Mouse input for The Garden Gate: clicks become logical coordinates in
// the fixed 1280x720 field, whatever the window size is. The pointer's
// position is tracked too, so the game can answer a hover with a label.

import { FIELD } from './config.js';

/** Map a pointer event on `canvas` to logical field coordinates. */
export function toField(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / FIELD.width, rect.height / FIELD.height);
  const ox = (rect.width - FIELD.width * scale) / 2;
  const oy = (rect.height - FIELD.height * scale) / 2;
  return {
    x: (event.clientX - rect.left - ox) / scale,
    y: (event.clientY - rect.top - oy) / scale,
  };
}

/**
 * Collect clicks since the last read, and remember where the pointer is.
 * `takeClicks` returns the clicks and clears the queue, so the loop never
 * handles one click twice. `hover` is the pointer's latest field position.
 */
export function createInput(canvas) {
  const queue = [];
  const hover = { x: -1, y: -1, inside: false };
  canvas.addEventListener('pointerdown', (event) => {
    queue.push(toField(canvas, event));
  });
  canvas.addEventListener('pointermove', (event) => {
    const p = toField(canvas, event);
    hover.x = p.x;
    hover.y = p.y;
    hover.inside = true;
  });
  canvas.addEventListener('pointerleave', () => {
    hover.inside = false;
  });
  return {
    hover,
    takeClicks() {
      return queue.splice(0, queue.length);
    },
  };
}
