// The Garden Gate: one scene, three hotspots, two inventory objects.
// The world holds only flags and text; the renderer paints them. Clicking is
// pure logic here so a shot can stage any scene by setting flags directly.

import { HOTSPOTS, ITEMS, LINES, MIRA } from './config.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_END = 'end';

/** A fresh world: nothing lit, nothing opened, the key and the jar waiting. */
export function createWorld() {
  const state = {
    screen: SCREEN_PLAY,
    lanternLit: false,
    jarFilled: false,
    gateOpen: false,
    bucketUp: false,
    selected: null,
    line: LINES.intro,
    sparkles: 0,
    time: 0,
  };
  return {
    state,

    reset() {
      state.screen = SCREEN_PLAY;
      state.lanternLit = false;
      state.jarFilled = false;
      state.gateOpen = false;
      state.bucketUp = false;
      state.selected = null;
      state.line = LINES.intro;
      state.sparkles = 0;
      state.time = 0;
    },

    /** Advance the clock; fireflies drift while the lantern burns. */
    tick(dt) {
      state.time += dt;
      if (state.lanternLit && state.sparkles < 26) state.sparkles += dt * 6;
    },

    /** The hotspot whose ring contains (x, y), or null. */
    hotspotAt(x, y) {
      for (const spot of HOTSPOTS) {
        const dx = x - spot.x;
        const dy = y - spot.y;
        if (dx * dx + dy * dy <= spot.r * spot.r) return spot.id;
      }
      return null;
    },

    /** The inventory item whose slot contains (x, y), or null. */
    itemAt(x, y) {
      const slots = inventorySlots();
      for (const slot of slots) {
        if (x >= slot.x && x <= slot.x + slot.w && y >= slot.y && y <= slot.y + slot.h) {
          return slot.id;
        }
      }
      return null;
    },

    /** Is (x, y) on Mira? She always has a hint. */
    miraAt(x, y) {
      const dx = x - MIRA.x;
      const dy = y - MIRA.y;
      return dx * dx + dy * dy <= MIRA.r * MIRA.r;
    },

    /**
     * What the cursor is over, for the hover label: a hotspot, an inventory
     * object, or Mira — each with the verb the click would do.
     */
    hoverAt(x, y) {
      const item = this.itemAt(x, y);
      if (item) {
        const found = ITEMS.find((it) => it.id === item);
        return {
          label: state.selected === item ? `${found.name} — selected` : `${found.name} — click to take`,
        };
      }
      if (this.miraAt(x, y)) return { label: 'Mira — click to talk' };
      const spot = this.hotspotAt(x, y);
      if (spot) {
        const found = HOTSPOTS.find((h) => h.id === spot);
        return { label: `${found.label} — click to look` };
      }
      return null;
    },

    /**
     * One click at logical (x, y). Returns true when something happened.
     * An inventory click selects the object; a hotspot click uses the
     * selected object on it, or just looks at it when nothing is selected.
     */
    click(x, y) {
      if (state.screen === SCREEN_END) {
        this.reset();
        return true;
      }
      const item = this.itemAt(x, y);
      if (item) {
        state.selected = state.selected === item ? null : item;
        state.line = item === 'key'
          ? 'A brass key, warm from the sun. Shaped like a firefly.'
          : state.jarFilled
            ? 'The jar glows with fireflies. Light, bottled.'
            : 'An empty jar. It is waiting for something that glows.';
        return true;
      }
      if (this.miraAt(x, y)) {
        state.line = LINES.miraHint;
        return true;
      }
      const spot = this.hotspotAt(x, y);
      if (!spot) {
        state.selected = null;
        return false;
      }
      if (spot === 'gate') return this.useGate();
      if (spot === 'well') return this.useWell();
      return this.useLantern();
    },

    useGate() {
      if (state.gateOpen) {
        state.screen = SCREEN_END;
        state.line = LINES.end;
        return true;
      }
      if (state.selected === 'key') {
        state.gateOpen = true;
        state.selected = null;
        state.line = LINES.gateOpen;
        return true;
      }
      state.line = state.jarFilled ? LINES.gateLocked : LINES.gateHint;
      return true;
    },

    useWell() {
      state.bucketUp = !state.bucketUp;
      state.line = state.bucketUp ? LINES.well : LINES.wellHint;
      return true;
    },

    useLantern() {
      if (state.selected === 'jar') {
        if (!state.lanternLit) {
          state.line = LINES.jarEmpty;
          return true;
        }
        state.jarFilled = true;
        state.selected = null;
        state.line = LINES.jarFill;
        return true;
      }
      state.lanternLit = true;
      state.line = LINES.lantern;
      return true;
    },
  };
}

/** The two inventory slots, in logical coordinates (bottom bar, right side). */
export function inventorySlots() {
  return ITEMS.map((item, i) => ({
    id: item.id,
    name: item.name,
    hint: item.hint,
    x: 1010 + i * 118,
    y: 640,
    w: 104,
    h: 62,
  }));
}
