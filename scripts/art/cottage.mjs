import { Canvas, clamp } from './canvas.mjs';

export const ROOFS = {
  terracotta: ['#7a3436', '#a0453d', '#c25c46', '#db7a55', '#ee9d6c', '#fbc490'],
  slate: ['#35425e', '#465a7c', '#5c7799', '#7a98b4', '#9dbbca', '#cbdfdf'],
  moss: ['#39503c', '#4d6b45', '#68894f', '#88a65f', '#adc37a', '#d5dfa2'],
  honey: ['#80502e', '#a87038', '#cb9446', '#e4b45c', '#f3d07e', '#fcebae'],
  plum: ['#4e3150', '#6c4468', '#8c5c82', '#aa7a9a', '#c79bb2', '#e8c8d0'],
};
const OUT = '#4a2a33';
const WOOD = ['#6b4036', '#8f5a40', '#b57a4c', '#d6a063', '#ecc487'];
const WALL = ['#c9a27e', '#e2c59c', '#f3e0ba', '#fcf1d6'];
const STONE = ['#6f6470', '#94868a', '#b8aba3', '#d9cfbe'];
const LEAVES = ['#47744a', '#6a9c4e', '#94bf5e'];

const SCALLOP = [2, 1, 0, 0, 0, 0, 1, 2];

function glowPane(c, x, y, w, h) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const t = (i + j) / (w + h);
    c.set(x + i, y + j, t < 0.25 ? '#fffbd8' : t < 0.6 ? '#ffe998' : '#ffcb62');
  }
}

function shuttered(c, x, y) { // 14 wide window with shutters and a flower box
  c.rect(x - 1, y - 1, 16, 15, OUT);
  c.rect(x, y, 14, 13, WOOD[2]); c.rect(x, y, 14, 1, WOOD[4]); c.rect(x, y, 1, 13, WOOD[3]);
  glowPane(c, x + 2, y + 2, 10, 9);
  c.rect(x + 6, y + 2, 2, 9, WOOD[1]); c.rect(x + 2, y + 6, 10, 1, WOOD[1]);
  c.rect(x + 2, y + 2, 10, 1, '#f2b65a');
  for (const [sx, lit] of [[x - 6, 1], [x + 15, 0]]) {
    c.rect(sx - (lit ? 0 : 0), y - 1, 6, 15, OUT);
    c.rect(sx + (lit ? 1 : 0), y, 5, 13, lit ? '#6fa08c' : '#5a8a7c');
    for (let j = 2; j < 12; j += 2) c.rect(sx + (lit ? 2 : 1), y + j, 3, 1, lit ? '#4b7a70' : '#42695f');
    c.rect(sx + (lit ? 1 : 0), y, 5, 1, '#93c0a4');
  }
  // box
  c.rect(x - 3, y + 14, 20, 6, OUT);
  c.rect(x - 2, y + 15, 18, 4, WOOD[2]); c.rect(x - 2, y + 15, 18, 1, WOOD[4]); c.rect(x - 2, y + 18, 18, 1, WOOD[1]);
  for (let i = -3; i < 17; i++) {
    const h = [2, 3, 3, 2, 4, 3][(i + 6) % 6];
    for (let j = 0; j < h; j++) c.set(x + i, y + 14 - j, LEAVES[j === h - 1 ? 2 : j === 0 ? 0 : 1]);
  }
  [[-2, 0], [2, 1], [6, 0], [10, 1], [14, 0]].forEach(([i, k]) => {
    const [hi, lo] = k ? ['#fff6e4', '#e8cfae'] : ['#f79a86', '#d65d58'];
    c.set(x + i, y + 11, hi); c.set(x + i + 1, y + 11, hi); c.set(x + i, y + 12, hi); c.set(x + i + 1, y + 12, lo);
  });
}

/** 96x104 cottage. Its footprint is 5 tiles wide, with the door in the middle one. */
export function cottage(roof) {
  const c = new Canvas(96, 104);
  const cx = 47.5, base = 101;

  // ---- walls ----
  const wl = 10, wr = 85;
  c.rect(wl - 1, 58, wr - wl + 3, base - 57, OUT);
  for (let y = 58; y < base; y++) for (let x = wl; x <= wr; x++) {
    let t = x < wl + 3 ? 3 : x > wr - 8 ? 1 : 2;
    if ((x * 5 + y * 3) % 37 === 0) t = Math.max(1, t - 1);
    if ((x * 3 + y * 11) % 41 === 0) t = 3;
    c.set(x, y, WALL[t]);
  }
  for (const x of [wl, 35, 57, wr - 3]) { // timber posts
    c.rect(x, 58, 4, base - 58, WOOD[1]); c.rect(x, 58, 1, base - 58, WOOD[3]); c.rect(x + 1, 58, 2, base - 58, WOOD[2]);
  }
  for (let y = base - 7; y < base; y++) for (let x = wl; x <= wr; x++) { // stone footing
    const row = y < base - 4 ? 0 : 1, u = (x + row * 4) % 9, v = (y - (base - 7)) - row * 3;
    const joint = u === 0 || (v === 3 && row) || (row === 0 && v === 2);
    c.set(x, y, joint ? STONE[0] : v === 0 ? STONE[3] : x > 66 ? STONE[1] : STONE[2]);
  }

  // ---- door ----
  const dx = 40, dw = 16, dt = 73;
  for (let y = dt; y < base; y++) for (let x = dx - 2; x < dx + dw + 2; x++) {
    const inArch = (m) => {
      const px = Math.abs(x + 0.5 - (dx + dw / 2)), r = dw / 2 + m;
      return y >= dt + 8 ? px <= r : px * px + (y + 0.5 - (dt + 8)) ** 2 <= r * r;
    };
    if (inArch(-1)) {
      const p = (x - dx - 1) % 4;
      c.set(x, y, p === 3 ? WOOD[0] : p === 0 ? WOOD[2] : WOOD[1]);
    } else if (inArch(0)) c.set(x, y, OUT);
    else if (inArch(2)) c.set(x, y, x < 48 ? WOOD[4] : WOOD[2]);
  }
  c.rect(45, 79, 6, 6, OUT); glowPane(c, 46, 80, 4, 4);
  c.set(52, 90, '#fbd468'); c.set(52, 91, '#b97a34'); c.set(53, 90, '#d99a3c');
  c.rect(37, base - 1, 22, 4, OUT); c.rect(38, base, 20, 2, STONE[3]); c.rect(38, base + 1, 20, 1, STONE[1]);

  shuttered(c, 19, 75);
  shuttered(c, 63, 75);

  // ---- roof ----
  const top = 11, H = 54;
  const roofC = new Canvas(96, 104);
  for (let y = top; y < top + H + 6; y++) for (let x = 0; x < 96; x++) {
    const px = (x - cx) / 46;
    const eave = top + H - 3 + Math.round(4 * px * px);
    if (y > eave) continue;
    const v = clamp((y - top) / (H - 6), 0, 1);
    const half = 24 + 22 * Math.pow(1 - (1 - v) ** 2.3, 0.62);
    if (Math.abs(x - cx) > half) continue;
    const s = (x - cx) / half; // -1 left edge, 1 right edge
    let t;
    if (y >= eave - 3) { // thick front lip
      const k = eave - y;
      t = k === 3 ? 5 : k === 2 ? 4 : k === 1 ? 2 : 1;
      if (s > 0.6) t -= 1;
    } else {
      const yy = y - top + 40 - Math.round(4 * px * px);
      const row = Math.floor(yy / 7), ly = yy % 7, u = (x + (row % 2) * 4) % 8;
      const yb = 6 - SCALLOP[u];
      let lum = 3.35 - s * 1.0 - Math.max(0, Math.abs(s) - 0.72) * 3.2 + (0.35 - v) * 1.1;
      if (v < 0.09) lum = 4.6 - s * 0.7;
      t = Math.round(lum);
      if (v >= 0.09) {
        if (ly === yb) t -= 2; else if (ly > yb) t -= 1; else if (ly === yb - 1 && u > 1 && u < 5) t += 1;
      }
    }
    roofC.set(x, y, roof[clamp(t, 0, 5)]);
  }
  roofC.outline(OUT);
  // shadow the roof throws on the wall
  for (let x = wl; x <= wr; x++) {
    const px = (x - cx) / 46, e = top + H - 2 + Math.round(4 * px * px);
    for (let y = e; y < e + 6; y++) c.shade(x, y, y < e + 4 ? [0.68, 0.6, 0.68] : [0.85, 0.8, 0.84]);
  }
  c.blit(roofC, 0, 0);

  // ---- chimney (rises out of the right-hand slope) ----
  c.rect(67, 2, 14, 27, OUT); c.rect(66, 4, 16, 5, OUT);
  for (let y = 9; y < 28; y++) for (let x = 68; x < 80; x++) {
    const row = Math.floor((y - 9) / 4), u = (x + row * 3) % 6;
    c.set(x, y, (y - 9) % 4 === 3 || u === 0 ? STONE[0] : x < 71 ? STONE[3] : x < 76 ? STONE[2] : STONE[1]);
  }
  c.rect(67, 5, 14, 3, STONE[2]); c.rect(67, 5, 14, 1, STONE[3]); c.rect(77, 6, 4, 2, STONE[1]);
  c.rect(68, 3, 12, 2, STONE[0]); c.rect(70, 3, 8, 1, '#4a3a44');

  // ---- round attic window set into the roof ----
  const gx = 47.5, gy = 43;
  for (let y = 26; y < 58; y++) for (let x = 30; x < 66; x++) {
    const px = Math.abs(x - gx), dy = y - gy, d = Math.hypot(px, dy);
    const inside = (r) => (dy <= 0 ? d <= r : px <= r && dy < 13);
    if (inside(9)) c.set(x, y, dy > 11 ? WALL[0] : x < 44 ? WALL[3] : x > 52 ? WALL[1] : WALL[2]);
    else if (inside(13)) {
      const l = dy <= 0 ? (-(x - gx) - dy) / 18 : (x < gx ? 0.35 : -0.35);
      c.set(x, y, d > 12 || (dy > 0 && px > 12) ? roof[x < gx ? 3 : 1] : roof[clamp(Math.round(3 + l * 2.4), 1, 5)]);
    } else if (inside(14)) c.set(x, y, OUT);
    if (inside(10) && !inside(9)) c.set(x, y, OUT);
    if (d <= 6.6) c.set(x, y, OUT);
    if (d <= 5.7) c.set(x, y, WOOD[x + y < gx + gy ? 3 : 2]);
  }
  for (let y = 38; y < 49; y++) for (let x = 42; x < 54; x++) {
    const d = Math.hypot(x - gx, y - gy);
    if (d > 4.4) continue;
    c.set(x, y, x === 47 || x === 48 || y === 43 ? WOOD[1] : x + y < 88 ? '#fffbd8' : x + y < 93 ? '#ffe998' : '#ffcb62');
  }
  c.rect(34, 56, 28, 1, OUT);
  return c;
}

/** Slants away to the lower right, the way late sun would throw it. */
export function cottageShadow() {
  const c = new Canvas(104, 60);
  for (let y = 0; y < 50; y++) for (let x = 8; x < 104; x++) {
    const right = 85 + Math.min(12, y * 0.7), left = 8 + Math.max(0, y - 45) * 2;
    const corner = Math.max(0, y - 43);
    if (x >= left && x < right - corner * corner * 0.22) c.set(x, y, '#3d4a2c', 84);
  }
  return c;
}
