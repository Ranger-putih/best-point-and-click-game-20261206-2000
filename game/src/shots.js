// The screenshot scenes behind ?shot=gate|well|lantern|open. Each one stages
// a real state of the same world — the clicks a player would have made,
// played forward in code — so the frame is what the game really looks like
// at that moment, and the same name always gives the same frame.

import { LINES } from './config.js';

/** Set `world` to the named scene and return the screen to draw over it. */
export function stageShot(name, world) {
  world.reset();
  const state = world.state;
  if (name === 'well') {
    state.bucketUp = true;
    state.line = LINES.well;
    return 'play';
  }
  if (name === 'lantern') {
    state.lanternLit = true;
    state.jarFilled = true;
    state.sparkles = 26;
    state.line = LINES.jarFill;
    return 'play';
  }
  if (name === 'open') {
    state.lanternLit = true;
    state.jarFilled = true;
    state.sparkles = 26;
    state.gateOpen = true;
    state.line = LINES.end;
    return 'end';
  }
  // 'gate' and anything else: the opening scene, untouched.
  state.line = LINES.intro;
  return 'play';
}
