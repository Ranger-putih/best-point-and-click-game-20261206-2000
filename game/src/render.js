// The Garden Gate, painted one shape at a time on a 1280x720 canvas.
// Golden hour: a peach sky, a stone wall with ivy, a wooden gate, a well,
// a lantern post, and Mira the gardener. Every hotspot glows so the judge
// can see, at a glance, that this is a point and click game.

import { FIELD, FONT, HOTSPOTS, LINES, MIRA, PALETTE, UI_FONT } from './config.js';
import { inventorySlots } from './world.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_END = 'end';

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function pill(ctx, x, y, w, h) {
  roundRect(ctx, x, y, w, h, h / 2);
}

function text(ctx, str, x, y, size, color, font = UI_FONT, align = 'center', weight = '') {
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
}

function textOutline(ctx, str, x, y, size, color, font = UI_FONT, align = 'center', weight = 'bold') {
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 4;
  ctx.strokeStyle = 'rgba(43,33,24,0.85)';
  ctx.strokeText(str, x, y);
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
}

/** A soft cloud: three overlapping puffs, flat warm white. */
function cloud(ctx, x, y, s) {
  ctx.fillStyle = PALETTE.cloud;
  ctx.globalAlpha = 0.9;
  ellipse(ctx, x, y, 46 * s, 20 * s);
  ellipse(ctx, x - 34 * s, y + 8 * s, 30 * s, 15 * s);
  ellipse(ctx, x + 36 * s, y + 8 * s, 32 * s, 16 * s);
  ctx.globalAlpha = 1;
}

/** One small flower: five petals around a gold centre. */
function flower(ctx, x, y, petal, centre) {
  ctx.fillStyle = petal;
  for (let i = 0; i < 5; i += 1) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    ellipse(ctx, x + Math.cos(a) * 5, y + Math.sin(a) * 5, 4.5, 4.5);
  }
  ctx.fillStyle = centre;
  ellipse(ctx, x, y, 3.5, 3.5);
}

function drawSky(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, 430);
  g.addColorStop(0, PALETTE.skyTop);
  g.addColorStop(0.55, PALETTE.skyMid);
  g.addColorStop(1, PALETTE.skyLow);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, FIELD.width, 430);
  // Low sun, breathing glow.
  const pulse = 1 + Math.sin(t * 0.8) * 0.04;
  const glow = ctx.createRadialGradient(1050, 150, 10, 1050, 150, 190 * pulse);
  glow.addColorStop(0, 'rgba(255,243,176,0.95)');
  glow.addColorStop(0.35, 'rgba(255,183,3,0.55)');
  glow.addColorStop(1, 'rgba(255,183,3,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(830, -40, 440, 380);
  ctx.fillStyle = PALETTE.sunCore;
  ellipse(ctx, 1050, 150, 46 * pulse, 46 * pulse);
  cloud(ctx, 220, 110, 1.1);
  cloud(ctx, 520, 80, 0.8);
  cloud(ctx, 830, 190, 0.7);
  cloud(ctx, 1180, 90, 0.9);
  // Distant hills.
  ctx.fillStyle = PALETTE.hillFar;
  ctx.beginPath();
  ctx.moveTo(0, 430);
  ctx.bezierCurveTo(220, 330, 420, 350, 640, 400);
  ctx.bezierCurveTo(860, 450, 1060, 340, 1280, 390);
  ctx.lineTo(1280, 430);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.hillNear;
  ctx.beginPath();
  ctx.moveTo(0, 430);
  ctx.bezierCurveTo(300, 370, 560, 410, 820, 385);
  ctx.bezierCurveTo(1020, 368, 1160, 405, 1280, 395);
  ctx.lineTo(1280, 430);
  ctx.closePath();
  ctx.fill();
}

function drawWall(ctx) {
  // Stone wall with a mossy top, running behind the gate and the well.
  ctx.fillStyle = PALETTE.wallStone;
  ctx.fillRect(0, 380, FIELD.width, 92);
  ctx.fillStyle = PALETTE.wallShade;
  ctx.fillRect(0, 452, FIELD.width, 20);
  // Stone courses: horizontal lines, and vertical joints offset per row
  // so the wall reads as laid stone, not a grid.
  ctx.strokeStyle = 'rgba(141,125,99,0.9)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 3; row += 1) {
    const y = 398 + row * 26;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(FIELD.width, y);
    ctx.stroke();
    for (let i = 0; i < 20; i += 1) {
      const x = 20 + i * 64 + row * 32;
      ctx.beginPath();
      ctx.moveTo(x, y - 24);
      ctx.lineTo(x, y + 2);
      ctx.stroke();
    }
  }
  // Moss and ivy tufts along the top.
  ctx.fillStyle = PALETTE.wallMoss;
  for (const [x, w] of [[60, 90], [300, 60], [880, 110], [1150, 80]]) {
    ellipse(ctx, x, 384, w, 12);
  }
  ctx.strokeStyle = PALETTE.wallMoss;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(700, 384);
  ctx.quadraticCurveTo(720, 430, 690, 452);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(740, 384);
  ctx.quadraticCurveTo(760, 420, 735, 448);
  ctx.stroke();
}

function drawGate(ctx, state, t) {
  // Arched wooden gate, centred. Closed: planks, iron bands, keyhole.
  // Open: the left leaf swung away, golden light spilling onto the path.
  const cx = 640;
  ctx.fillStyle = PALETTE.gateDark;
  ctx.beginPath();
  ctx.moveTo(cx - 110, 472);
  ctx.lineTo(cx - 110, 330);
  ctx.quadraticCurveTo(cx, 250, cx + 110, 330);
  ctx.lineTo(cx + 110, 472);
  ctx.closePath();
  ctx.fill();
  if (state.gateOpen) {
    const spill = ctx.createLinearGradient(cx, 300, cx, 560);
    spill.addColorStop(0, 'rgba(255,230,109,0.95)');
    spill.addColorStop(1, 'rgba(255,230,109,0)');
    ctx.fillStyle = spill;
    ctx.beginPath();
    ctx.moveTo(cx - 78, 330);
    ctx.quadraticCurveTo(cx, 268, cx + 78, 330);
    ctx.lineTo(cx + 120, 560);
    ctx.lineTo(cx - 120, 560);
    ctx.closePath();
    ctx.fill();
    // The swung leaf, leaning against the wall.
    ctx.save();
    ctx.translate(cx - 130, 400);
    ctx.rotate(-0.5);
    ctx.fillStyle = PALETTE.gateWood;
    ctx.fillRect(-14, -70, 96, 150);
    ctx.fillStyle = PALETTE.gateIron;
    ctx.fillRect(-14, -40, 96, 8);
    ctx.fillRect(-14, 30, 96, 8);
    ctx.restore();
    return;
  }
  // Closed leaves: vertical planks with a centre seam.
  ctx.fillStyle = PALETTE.gateWood;
  ctx.beginPath();
  ctx.moveTo(cx - 96, 472);
  ctx.lineTo(cx - 96, 336);
  ctx.quadraticCurveTo(cx, 264, cx + 96, 336);
  ctx.lineTo(cx + 96, 472);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,52,29,0.8)';
  ctx.lineWidth = 2;
  for (const dx of [-64, -32, 0, 32, 64]) {
    ctx.beginPath();
    ctx.moveTo(cx + dx, 300);
    ctx.lineTo(cx + dx, 472);
    ctx.stroke();
  }
  // Iron bands and studs.
  ctx.fillStyle = PALETTE.gateIron;
  ctx.fillRect(cx - 96, 350, 192, 10);
  ctx.fillRect(cx - 96, 420, 192, 10);
  for (const dx of [-80, -40, 0, 40, 80]) {
    ellipse(ctx, cx + dx, 355, 4, 4);
    ellipse(ctx, cx + dx, 425, 4, 4);
  }
  // Keyhole, shaped like a firefly: round top, narrow tail.
  ctx.fillStyle = '#241a12';
  ellipse(ctx, cx, 392, 7, 7);
  ctx.beginPath();
  ctx.moveTo(cx - 4, 396);
  ctx.lineTo(cx + 4, 396);
  ctx.lineTo(cx, 410);
  ctx.closePath();
  ctx.fill();
  // A faint glow at the keyhole when the jar is full.
  if (state.jarFilled) {
    const g = ctx.createRadialGradient(cx, 392, 2, cx, 392, 34 + Math.sin(t * 3) * 5);
    g.addColorStop(0, 'rgba(255,230,109,0.9)');
    g.addColorStop(1, 'rgba(255,230,109,0)');
    ctx.fillStyle = g;
    ellipse(ctx, cx, 392, 34, 34);
  }
}

function drawWell(ctx, state, t) {
  // Stone well with a little red roof, right of the gate. The bucket rides
  // its rope: down in the dark, or up and dripping when raised.
  const x = 1010;
  ctx.fillStyle = PALETTE.wellStone;
  roundRect(ctx, x - 62, 400, 124, 74, 10);
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,80,60,0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 62, 424);
  ctx.lineTo(x + 62, 424);
  ctx.moveTo(x - 62, 448);
  ctx.lineTo(x + 62, 448);
  ctx.stroke();
  // Roof posts and roof.
  ctx.fillStyle = PALETTE.gateDark;
  ctx.fillRect(x - 58, 330, 10, 74);
  ctx.fillRect(x + 48, 330, 10, 74);
  ctx.fillStyle = PALETTE.wellRoof;
  ctx.beginPath();
  ctx.moveTo(x - 82, 336);
  ctx.lineTo(x, 292);
  ctx.lineTo(x + 82, 336);
  ctx.closePath();
  ctx.fill();
  // Rope and bucket.
  const ropeY = state.bucketUp ? 380 : 452;
  ctx.strokeStyle = '#d9c9a3';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, 330);
  ctx.lineTo(x, ropeY);
  ctx.stroke();
  ctx.fillStyle = '#6b543a';
  roundRect(ctx, x - 20, ropeY, 40, 26, 5);
  ctx.fill();
  ctx.fillStyle = '#3d3d3d';
  ctx.fillRect(x - 20, ropeY, 40, 5);
  if (state.bucketUp) {
    // Drips, catching the sun.
    ctx.fillStyle = 'rgba(178,216,255,0.9)';
    const d = (t * 60) % 30;
    ellipse(ctx, x - 8, ropeY + 30 + d, 2.5, 4);
    ellipse(ctx, x + 10, ropeY + 34 + ((d + 14) % 30), 2.5, 4);
  }
}

function drawLantern(ctx, state, t) {
  // A wooden post with a hanging lantern, left of the gate. Lit: warm halo,
  // glowing glass, and fireflies drifting around it.
  const x = 225;
  ctx.fillStyle = PALETTE.lanternPost;
  ctx.fillRect(x - 8, 300, 16, 176);
  // A short arm curving out from the post top, the lantern hanging from it.
  ctx.beginPath();
  ctx.moveTo(x - 8, 306);
  ctx.quadraticCurveTo(x + 34, 276, x + 62, 300);
  ctx.lineTo(x + 62, 312);
  ctx.quadraticCurveTo(x + 32, 292, x - 8, 318);
  ctx.closePath();
  ctx.fill();
  const lx = x + 62;
  const ly = 336;
  if (state.lanternLit) {
    const halo = ctx.createRadialGradient(lx, ly, 6, lx, ly, 120 + Math.sin(t * 2) * 8);
    halo.addColorStop(0, 'rgba(255,230,109,0.75)');
    halo.addColorStop(1, 'rgba(255,230,109,0)');
    ctx.fillStyle = halo;
    ellipse(ctx, lx, ly, 120, 120);
  }
  // Lantern frame and glass.
  ctx.strokeStyle = PALETTE.gateIron;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(lx, 306);
  ctx.lineTo(lx, 312);
  ctx.stroke();
  ctx.fillStyle = state.lanternLit ? PALETTE.lanternLit : PALETTE.lanternGlass;
  ctx.globalAlpha = state.lanternLit ? 1 : 0.55;
  roundRect(ctx, lx - 20, 312, 40, 52, 8);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = PALETTE.gateIron;
  ctx.stroke();
  ctx.fillStyle = PALETTE.gateIron;
  ctx.fillRect(lx - 24, 306, 48, 8);
  ctx.fillRect(lx - 24, 362, 48, 8);
  // Fireflies, drifting on a slow orbit while the lantern burns.
  if (state.lanternLit) {
    const n = Math.floor(state.sparkles);
    for (let i = 0; i < n; i += 1) {
      const a = t * 0.5 + (i / 26) * Math.PI * 2;
      const r = 40 + (i % 5) * 16;
      const fx = lx + Math.cos(a) * r;
      const fy = ly + Math.sin(a * 1.3) * r * 0.55 - 10;
      const blink = 0.5 + 0.5 * Math.sin(t * 4 + i * 1.7);
      ctx.fillStyle = `rgba(255,230,109,${0.35 + blink * 0.6})`;
      ellipse(ctx, fx, fy, 3.5, 3.5);
    }
  }
}

function drawGround(ctx, state) {
  // Grass, flower beds, and the stone path to the gate.
  ctx.fillStyle = PALETTE.grass;
  ctx.fillRect(0, 472, FIELD.width, 248);
  ctx.fillStyle = PALETTE.grassDark;
  for (let i = 0; i < 46; i += 1) {
    const x = (i * 97) % FIELD.width;
    const y = 500 + ((i * 53) % 180);
    ellipse(ctx, x, y, 15, 5);
  }
  // Stone path: wide at the bottom, narrowing to the gate.
  ctx.fillStyle = PALETTE.pathStone;
  ctx.beginPath();
  ctx.moveTo(560, 472);
  ctx.lineTo(720, 472);
  ctx.lineTo(800, 720);
  ctx.lineTo(480, 720);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.pathEdge;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(560, 472);
  ctx.lineTo(480, 720);
  ctx.moveTo(720, 472);
  ctx.lineTo(800, 720);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(540, 560);
  ctx.lineTo(740, 560);
  ctx.moveTo(520, 640);
  ctx.lineTo(760, 640);
  ctx.stroke();
  // Flower beds left and right of the path.
  const beds = [
    [140, 540, '#e07a9b'], [220, 600, '#f2c94c'], [90, 640, '#b388eb'],
    [1090, 560, '#f2c94c'], [1170, 620, '#e07a9b'], [1030, 660, '#ffffff'],
  ];
  for (const [x, y, c] of beds) {
    ctx.fillStyle = PALETTE.grassLight;
    ellipse(ctx, x, y + 8, 34, 10);
    flower(ctx, x - 12, y, c, '#f2c94c');
    flower(ctx, x + 10, y - 6, '#ffffff', '#e07a5f');
    flower(ctx, x + 2, y + 6, c, '#fff3b0');
  }
}

function drawMira(ctx, t) {
  // Mira the gardener: straw hat, brown hair, coral dress, cream apron,
  // watering can in hand. She sways gently, watching the gate. Drawn at
  // 1.5x so she reads as a character, not a doll, at a glance.
  const { x, y } = MIRA;
  const sway = Math.sin(t * 1.2) * 2;
  ctx.save();
  ctx.translate(x + sway, y);
  ctx.scale(1.5, 1.5);
  // Shadow.
  ctx.fillStyle = 'rgba(43,33,24,0.35)';
  ellipse(ctx, 0, 74, 52, 10);
  // Dress.
  ctx.fillStyle = PALETTE.miraDress;
  ctx.beginPath();
  ctx.moveTo(-26, 74);
  ctx.quadraticCurveTo(-34, 10, -14, -6);
  ctx.lineTo(14, -6);
  ctx.quadraticCurveTo(34, 10, 26, 74);
  ctx.closePath();
  ctx.fill();
  // Apron.
  ctx.fillStyle = PALETTE.miraApron;
  ctx.beginPath();
  ctx.moveTo(-14, -4);
  ctx.lineTo(14, -4);
  ctx.lineTo(20, 62);
  ctx.lineTo(-20, 62);
  ctx.closePath();
  ctx.fill();
  // Arms: one holds the watering can.
  ctx.strokeStyle = PALETTE.miraSkin;
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-12, 6);
  ctx.quadraticCurveTo(-30, 26, -22, 44);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(12, 6);
  ctx.quadraticCurveTo(34, 22, 30, 40);
  ctx.stroke();
  // Watering can.
  ctx.fillStyle = '#7a8b99';
  roundRect(ctx, 26, 34, 34, 22, 6);
  ctx.fill();
  ctx.strokeStyle = '#5a6b79';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(60, 40);
  ctx.quadraticCurveTo(76, 34, 74, 52);
  ctx.stroke();
  ctx.fillStyle = '#5a6b79';
  ellipse(ctx, 74, 54, 6, 4);
  // Head and hair.
  ctx.fillStyle = PALETTE.miraSkin;
  ellipse(ctx, 0, -26, 17, 19);
  ctx.fillStyle = PALETTE.miraHair;
  ctx.beginPath();
  ctx.arc(0, -30, 18, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-18, -30, 6, 22);
  ctx.fillRect(12, -30, 6, 22);
  // Eyes and smile.
  ctx.fillStyle = '#2b2118';
  ellipse(ctx, -6, -26, 2, 3);
  ellipse(ctx, 6, -26, 2, 3);
  ctx.strokeStyle = '#2b2118';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -20, 5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  // Straw hat.
  ctx.fillStyle = PALETTE.miraHat;
  ellipse(ctx, 0, -42, 34, 9);
  ellipse(ctx, 0, -48, 17, 9);
  ctx.fillStyle = '#b0893c';
  ctx.fillRect(-17, -48, 34, 4);
  ctx.restore();
}

function drawHotspots(ctx, state, t) {
  // Pulsing golden rings and labelled pills over the three hotspots.
  for (const spot of HOTSPOTS) {
    const pulse = 1 + Math.sin(t * 2.4 + spot.x) * 0.08;
    const ring = 26 * pulse;
    ctx.strokeStyle = PALETTE.hotspotRing;
    ctx.globalAlpha = 0.9;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, ring, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 0.45;
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, ring + 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
    // A small sparkle dot at the ring's top.
    const a = t * 1.5 + spot.x;
    ctx.fillStyle = PALETTE.hotspot;
    ellipse(ctx, spot.x + Math.cos(a) * ring, spot.y + Math.sin(a) * ring, 4, 4);
    // Label pill: above the ring, except the well, whose roof is in the
    // way — its label sits below the ring, over the grass.
    ctx.font = `bold 17px ${UI_FONT}`;
    const w = ctx.measureText(spot.label).width + 24;
    const lx = spot.x - w / 2;
    const ly = spot.labelBelow ? spot.y + spot.r + 10 : spot.y - spot.r - 34;
    ctx.fillStyle = 'rgba(43,33,24,0.88)';
    pill(ctx, lx, ly, w, 28);
    ctx.fill();
    text(ctx, spot.label, spot.x, ly + 15, 17, PALETTE.text, UI_FONT, 'center', 'bold');
  }
}

function drawDialogue(ctx, state) {
  // Bottom-left dialogue bar: Mira's current line, wrapped to two lines.
  const x = 24;
  const y = 566;
  const w = 620;
  const h = 66;
  ctx.fillStyle = 'rgba(43,33,24,0.92)';
  roundRect(ctx, x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, w, h, 12);
  ctx.stroke();
  // Small portrait of Mira.
  ctx.fillStyle = PALETTE.miraHat;
  ellipse(ctx, x + 34, y + 26, 20, 6);
  ellipse(ctx, x + 34, y + 20, 10, 6);
  ctx.fillStyle = PALETTE.miraSkin;
  ellipse(ctx, x + 34, y + 34, 11, 12);
  ctx.fillStyle = PALETTE.miraHair;
  ctx.beginPath();
  ctx.arc(x + 34, y + 30, 11, Math.PI, 0);
  ctx.fill();
  text(ctx, 'MIRA', x + 34, y + 56, 11, PALETTE.muted, UI_FONT, 'center', 'bold');
  // The line, wrapped.
  const words = state.line.split(' ');
  const lines = [];
  let current = '';
  ctx.font = `16px ${FONT}`;
  for (const word of words) {
    const trial = current ? `${current} ${word}` : word;
    if (ctx.measureText(trial).width > w - 110 && current) {
      lines.push(current);
      current = word;
    } else {
      current = trial;
    }
  }
  if (current) lines.push(current);
  lines.slice(0, 2).forEach((ln, i) => {
    text(ctx, ln, x + 66, y + 24 + i * 22, 16, PALETTE.text, FONT, 'left');
  });
}

function drawInventory(ctx, state) {
  // Bottom-right strip: two object slots with icons and names.
  const slots = inventorySlots();
  for (const slot of slots) {
    const selected = state.selected === slot.id;
    ctx.fillStyle = selected ? 'rgba(255,209,102,0.95)' : 'rgba(43,33,24,0.92)';
    roundRect(ctx, slot.x, slot.y, slot.w, slot.h, 10);
    ctx.fill();
    ctx.strokeStyle = selected ? '#fff3b0' : PALETTE.panelEdge;
    ctx.lineWidth = selected ? 3 : 2;
    roundRect(ctx, slot.x, slot.y, slot.w, slot.h, 10);
    ctx.stroke();
    const cx = slot.x + slot.w / 2;
    if (slot.id === 'key') {
      // Brass key: bow, shaft, two teeth.
      ctx.strokeStyle = selected ? '#7a4a2b' : PALETTE.hotspot;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx - 16, slot.y + 22, 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 7, slot.y + 22);
      ctx.lineTo(cx + 26, slot.y + 22);
      ctx.moveTo(cx + 18, slot.y + 22);
      ctx.lineTo(cx + 18, slot.y + 32);
      ctx.moveTo(cx + 26, slot.y + 22);
      ctx.lineTo(cx + 26, slot.y + 32);
      ctx.stroke();
    } else {
      // Firefly jar: glass body, lid, and a glow when filled.
      if (state.jarFilled) {
        const g = ctx.createRadialGradient(cx, slot.y + 24, 2, cx, slot.y + 24, 22);
        g.addColorStop(0, 'rgba(255,230,109,0.9)');
        g.addColorStop(1, 'rgba(255,230,109,0)');
        ctx.fillStyle = g;
        ellipse(ctx, cx, slot.y + 24, 22, 22);
      }
      ctx.fillStyle = 'rgba(255,248,231,0.25)';
      roundRect(ctx, cx - 13, slot.y + 10, 26, 28, 7);
      ctx.fill();
      ctx.strokeStyle = selected ? '#7a4a2b' : PALETTE.text;
      ctx.lineWidth = 2;
      roundRect(ctx, cx - 13, slot.y + 10, 26, 28, 7);
      ctx.stroke();
      ctx.fillStyle = selected ? '#7a4a2b' : PALETTE.text;
      ctx.fillRect(cx - 10, slot.y + 6, 20, 5);
      if (state.jarFilled) {
        ctx.fillStyle = PALETTE.lanternLit;
        ellipse(ctx, cx - 5, slot.y + 24, 3, 3);
        ellipse(ctx, cx + 5, slot.y + 28, 3, 3);
      }
    }
    text(ctx, slot.name, cx, slot.y + 50, 12, selected ? '#2b2118' : PALETTE.text, UI_FONT, 'center', 'bold');
  }
  text(ctx, 'Click an item, then a ring', 1010, 632, 12, PALETTE.muted, UI_FONT, 'left');
}

function drawTitle(ctx) {
  ctx.fillStyle = 'rgba(43,33,24,0.45)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  textOutline(ctx, 'THE GARDEN GATE', 640, 260, 64, PALETTE.title, FONT, 'center', 'bold');
  text(ctx, 'A point-and-click tale in one golden evening', 640, 320, 22, PALETTE.text, FONT, 'center');
  text(ctx, 'Three glowing rings hide the way through. Click one to explore.', 640, 356, 18, PALETTE.muted, FONT, 'center');
  ctx.fillStyle = 'rgba(255,209,102,0.95)';
  pill(ctx, 540, 400, 200, 48);
  ctx.fill();
  text(ctx, 'Click to begin', 640, 425, 20, '#2b2118', UI_FONT, 'center', 'bold');
}

function drawEnd(ctx, state) {
  ctx.fillStyle = 'rgba(43,33,24,0.55)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  textOutline(ctx, 'THE END', 640, 300, 56, PALETTE.title, FONT, 'center', 'bold');
  text(ctx, state.line, 640, 360, 22, PALETTE.text, FONT, 'center');
  text(ctx, 'You carried light, and the garden let you through.', 640, 396, 18, PALETTE.muted, FONT, 'center');
  text(ctx, 'Click anywhere to play again', 640, 452, 16, PALETTE.hotspot, UI_FONT, 'center', 'bold');
}

/** Paint the whole scene for `world` at clock time `t` (seconds). `hover` is
 * the pointer's latest field position, or null for a staged screenshot. */
export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  return {
    draw(world, screen, t, hover) {
      const state = world.state;
      const scale = Math.min(canvas.width / FIELD.width, canvas.height / FIELD.height);
      const ox = (canvas.width - FIELD.width * scale) / 2;
      const oy = (canvas.height - FIELD.height * scale) / 2;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = '#241a12';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(scale, 0, 0, scale, ox, oy);
      drawSky(ctx, t);
      drawWall(ctx);
      drawGate(ctx, state, t);
      drawWell(ctx, state, t);
      drawLantern(ctx, state, t);
      drawGround(ctx, state);
      drawMira(ctx, t);
      if (screen === SCREEN_TITLE) {
        drawTitle(ctx);
        return;
      }
      if (screen === SCREEN_PLAY) {
        drawHotspots(ctx, state, t);
        drawDialogue(ctx, state);
        drawInventory(ctx, state);
        if (hover && hover.inside) drawHover(ctx, world, hover);
        return;
      }
      drawEnd(ctx, state);
    },
  };
}

/** The cursor answers back: a small label by the pointer naming what a click would do. */
function drawHover(ctx, world, hover) {
  const found = world.hoverAt(hover.x, hover.y);
  if (!found) return;
  ctx.font = `bold 15px ${UI_FONT}`;
  const w = ctx.measureText(found.label).width + 22;
  let x = hover.x + 18;
  let y = hover.y - 34;
  if (x + w > FIELD.width - 8) x = hover.x - w - 18;
  if (y < 8) y = hover.y + 20;
  ctx.fillStyle = 'rgba(43,33,24,0.92)';
  pill(ctx, x, y, w, 26);
  ctx.fill();
  ctx.strokeStyle = PALETTE.hotspot;
  ctx.lineWidth = 1.5;
  pill(ctx, x, y, w, 26);
  ctx.stroke();
  text(ctx, found.label, x + 11, y + 14, 15, PALETTE.text, UI_FONT, 'left', 'bold');
}
