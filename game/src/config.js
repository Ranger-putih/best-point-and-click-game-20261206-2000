// Every tuning number and colour for The Garden Gate, in one place.
// The scene is a fixed 1280x720 logical area; the renderer scales it to
// the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds. */
export const STEP = 1 / 60;

/** Golden-hour palette: warm peach sky, lavender dusk, deep green garden. */
export const PALETTE = {
  skyTop: '#f7b267',
  skyMid: '#f4845f',
  skyLow: '#c86b98',
  sunCore: '#fff3b0',
  sunGlow: '#ffb703',
  cloud: '#ffe8d6',
  hillFar: '#8a6fa8',
  hillNear: '#5d7a5a',
  wallStone: '#b8a88a',
  wallShade: '#8d7d63',
  wallMoss: '#6b8e5a',
  gateWood: '#7a4a2b',
  gateDark: '#5a341d',
  gateIron: '#3d3d3d',
  grass: '#5e8c4a',
  grassDark: '#47703a',
  grassLight: '#7ba95c',
  pathStone: '#d9c9a3',
  pathEdge: '#b3a17c',
  wellStone: '#9a8f7a',
  wellRoof: '#a44a3f',
  lanternPost: '#4a3527',
  lanternGlass: '#ffd166',
  lanternLit: '#ffe66d',
  miraSkin: '#f2c9a0',
  miraHair: '#5b3a29',
  miraDress: '#e07a5f',
  miraApron: '#f4f1de',
  miraHat: '#e9c46a',
  panel: '#2b2118',
  panelEdge: '#6b543a',
  text: '#fff8e7',
  muted: '#d8c9a8',
  hotspot: '#ffd166',
  hotspotRing: '#fff3b0',
  title: '#fff8e7',
};

export const FONT = 'Georgia, "Times New Roman", serif';
export const UI_FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** The three hotspots: name, centre, radius, label position. */
export const HOTSPOTS = [
  { id: 'gate', label: 'Old Gate', x: 640, y: 330, r: 96 },
  { id: 'well', label: 'Stone Well', x: 1010, y: 430, r: 78, labelBelow: true },
  { id: 'lantern', label: 'Lantern Post', x: 262, y: 335, r: 82 },
];

/** Where Mira the gardener stands. */
export const MIRA = { x: 800, y: 478, r: 78 };

/** The two inventory objects. */
export const ITEMS = [
  { id: 'key', name: 'Brass Key', hint: 'Shaped like a firefly' },
  { id: 'jar', name: 'Firefly Jar', hint: 'Empty, for now' },
];

/** What Mira says. `speaker` is shown in the dialogue bar. */
export const LINES = {
  intro: 'The gate only opens for those who carry light. — Mira',
  gateLocked: 'Locked. The keyhole is shaped like a firefly.',
  gateHint: 'The gate is locked. Something in the garden must open it.',
  well: 'Cold water, deep as a secret. The bucket comes up empty.',
  wellHint: 'The old well keeps its secrets at the bottom.',
  lantern: 'The lantern wakes the fireflies. Look — they are coming.',
  jarFill: 'Now I carry light in a jar. The gate will know me.',
  jarEmpty: 'The jar is empty. Fireflies only come to a lit lantern.',
  keyUse: 'The brass key turns like it was made for this lock.',
  gateOpen: 'The gate swings open! Golden light spills onto the path.',
  miraHint: 'Mira smiles. “Try the lantern first. Light calls to light.”',
  end: 'You step through the gate. The garden keeps its secrets — for now.',
};
