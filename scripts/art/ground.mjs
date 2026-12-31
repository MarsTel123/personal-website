import { Canvas, rng } from './canvas.mjs';

export const GRASS = { deep: '#7f9f48', dark: '#96b454', base: '#a5c15d', light: '#b3cc69' };
const PATH = { rim: '#8d7a48', edge: '#b98f5c', dark: '#d3ad75', base: '#e4c48c', light: '#efd6a4' };

/** Strip of 16x16 grass tiles: 4 plain variants, then 2 with flowers, then those 2 again with the flowers swaying. */
export function grass() {
  const c = new Canvas(16 * 8, 16);
  c.rect(0, 0, c.w, 16, GRASS.base);
  const r = rng(11);
  for (let t = 0; t < 6; t++) {
    const X = t * 16;
    // soft checker of broad blades keeps the lawn textured but quiet
    for (const [x, y] of [[[1, 2], [8, 9]], [[7, 3]], [[2, 10], [9, 1]], [[4, 6]], [[1, 11]], [[1, 1]]][t]) {
      const dx = Math.floor(r() * 4), dy = Math.floor(r() * 3);
      const p = [X + x + dx, y + dy];
      c.set(p[0], p[1], GRASS.light); c.set(p[0] + 3, p[1], GRASS.light);
      c.set(p[0], p[1] + 1, GRASS.dark); c.set(p[0] + 1, p[1] + 1, GRASS.light);
      c.set(p[0] + 2, p[1] + 1, GRASS.light); c.set(p[0] + 3, p[1] + 1, GRASS.dark);
      c.set(p[0] + 1, p[1] + 2, GRASS.dark); c.set(p[0] + 2, p[1] + 2, GRASS.dark);
    }
  }
  for (const t of [4, 5]) for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { // copy the lawn under them
    const k = (y * c.w + t * 16 + x) * 4;
    c.d.copyWithin(k + 32 * 4, k, k + 4);
  }
  for (const sway of [0, 1]) {
    const flower = (x, y, hi, lo) => {
      const h = x + sway * 32;
      c.rect(h, y + 3, 3, 1, GRASS.deep);
      const s = h + sway;
      c.set(s + 1, y, hi); c.set(s, y + 1, hi); c.set(s + 2, y + 1, lo); c.set(s + 1, y + 2, lo); c.set(s + 1, y + 1, '#f6b73c');
    };
    flower(64 + 4, 5, '#fffaf0', '#ecdcc8'); flower(64 + 10, 10, '#fffaf0', '#ecdcc8');
    flower(80 + 9, 3, '#f7a08a', '#df6f62'); flower(80 + 3, 9, '#f7a08a', '#df6f62'); flower(80 + 11, 11, '#fbd98a', '#e6ac50');
  }
  return c;
}


/**
 * Terrain quarter-tiles (8x8). Columns: full, horizontal edge, vertical edge,
 * outer corner, inner corner. Rows: which quarter of the tile (TL, TR, BL, BR),
 * repeated for each animation frame. The game picks a quarter by looking at the
 * neighbouring tiles. `paint(d, shaded, tx, ty, frame)` gets the distance from
 * the rim and returns a colour.
 */
function quarters(paint, frames = 1) {
  const c = new Canvas(40, 32 * frames);
  const wob = [0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0];
  for (let f = 0; f < frames; f++) for (let kind = 0; kind < 5; kind++) for (let q = 0; q < 4; q++) for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
    const right = q % 2, bottom = q > 1;
    const tx = x + (right ? 8 : 0), ty = y + (bottom ? 8 : 0);
    const ex = right ? 7 - x : x, ey = bottom ? 7 - y : y; // distance from the tile's outer edge
    let d = 9;
    if (kind === 1) d = ey - 1 - wob[tx];
    if (kind === 2) d = ex - 1 - wob[ty];
    if (kind === 3) d = 6 - Math.hypot(Math.max(0, 7 - ex), Math.max(0, 7 - ey));
    if (kind === 4) d = Math.hypot(ex + 0.5, ey + 0.5) - 2.6;
    if (d < 0) continue;
    // the grass is a step higher, so the top and left rims are in its shade
    const shaded = kind === 1 ? !bottom : kind === 2 ? !right : !(right && bottom);
    c.set(kind * 8 + x, (f * 4 + q) * 8 + y, paint(d, shaded, tx, ty, f));
  }
  return c;
}

export function path() {
  const r = rng(5), speck = Array.from({ length: 256 }, () => r());
  return quarters((d, shaded, x, y) => {
    if (d < 1) return shaded ? PATH.rim : PATH.edge;
    if (d < 2) return shaded ? PATH.edge : PATH.light;
    if (d < 3 && shaded) return PATH.dark;
    const s = speck[y * 16 + x];
    return s > 0.965 ? PATH.dark : s < 0.05 ? PATH.light : PATH.base;
  });
}

export function cobble() {
  const r = rng(21), stones = [];
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) stones.push([(i + 0.5 + (j % 2) * 0.4 + (r() - 0.5) * 0.4) * 5.33, (j + 0.5 + (r() - 0.5) * 0.35) * 5.33, Math.floor(r() * 3)]);
  const wrap = (v) => ((v + 24) % 16) - 8;
  return quarters((d, shaded, x, y) => {
    if (d < 1) return shaded ? '#94785a' : '#a98c68';
    const near = stones.map(([sx, sy, k]) => { const dx = wrap(x - sx), dy = wrap(y - sy); return { dx, dy, k, n: Math.hypot(dx, dy) }; }).sort((a, b) => a.n - b.n);
    const [a, b] = near;
    if (b.n - a.n < 1) return '#c7b08c';
    if (a.dx + a.dy < -2) return '#ece0c4';
    if (a.dx + a.dy > 2.4) return '#cfbd9e';
    return ['#dccdae', '#e1d3b6', '#d9c8ab'][a.k];
  });
}

export function water() {
  const dash = [[2, 3, 4], [10, 7, 3], [5, 11, 4], [12, 14, 3]];
  return quarters((d, shaded, x, y, f) => {
    if (d < 1) return shaded ? '#6d6a45' : '#8d8453';
    if (d < 2) return shaded ? '#3f7f8c' : '#c9ebdc';
    if (d < 4 && shaded) return '#569fa8';
    if (d < 3) return '#8fd0cc';
    for (const [dx, dy, n] of dash) {
      const u = (x - dx - f * 2 + 32) % 16;
      if (y === dy && u < n) return '#a5dcd4';
      if (y === dy + 1 && u > 0 && u < n + 1) return '#62aeb4';
    }
    return '#72bcbf';
  }, 3);
}

/** Tall grass, plus the front blades that cover a walker's feet. */
export function tallGrass(front) {
  const c = new Canvas(16, front ? 13 : 20);
  const tones = ['#4f7f42', '#6a9a48', '#86b250', '#a9cb62'];
  const row = (y0, off, tall = 9) => {
    for (let b = 0; b < 4; b++) {
      const x = (b * 4 + off) % 16;
      for (let j = 0; j < tall; j++) for (let i = 0; i < 4; i++) {
        const w = j < 3 ? i === 1 : j < 5 ? i === 1 || i === 2 : true;
        if (!w) continue;
        c.set((x + i) % 16, y0 + j, tones[j === 0 ? 3 : j < 3 ? 2 : i === 1 ? 2 : i === 3 || j > tall - 2 ? 0 : 1]);
      }
    }
  };
  if (!front) { row(1, 0); row(6, 2); }
  if (front) row(1, 0, 12); else row(11, 0);
  return c;
}

// One look per room: planks (gap, dark, base, light), wallpaper stripes and trim, panelling.
export const ROOMS = {
  bedroom: { plank: ['#ad7347', '#bd8350', '#cb935c', '#d8a46b'], paper: ['#f6e2b8', '#f2d9a9', '#d9ba87'], panel: ['#8f5a40', '#c08a56', '#d6a063'] },
  workshop: { plank: ['#8d6a55', '#9f7a62', '#ae8a70', '#bf9d82'], paper: ['#cfd8d2', '#c5d0cb', '#a3b1ae'], panel: ['#4f6270', '#70879a', '#8fa8b6'] },
  library: { plank: ['#84503a', '#965f43', '#a56c4c', '#b87e5b'], paper: ['#a9bd93', '#9fb48a', '#84996f'], panel: ['#5c3a34', '#85553f', '#a3714c'] },
  studio: { plank: ['#c29262', '#d0a372', '#dcb181', '#e8c395'], paper: ['#f4dcd6', '#efd2ce', '#d8b3b4'], panel: ['#6c4468', '#9a6f90', '#b98bab'] },
  post: { plank: ['#a8784c', '#ba8a5a', '#c89a68', '#d7ac7a'], paper: ['#f8ecce', '#d3e2d2', '#b3c8b8'], panel: ['#7a3436', '#b5574a', '#d17a62'] },
};
export function floor({ plank: PLANK }) {
  const c = new Canvas(64, 16);
  for (let t = 0; t < 4; t++) for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
    const board = y >> 3, tone = [2, 1, 2, 2, 1, 2, 2, 1][(t * 2 + board) % 8];
    let k = tone;
    if (y % 8 === 7) k = 0; else if (y % 8 === 0) k = 3;
    if (x === [3, 11, 7, 14][(t + board * 2) % 4] && t % 2 === board) k = 0;
    if ((x + t * 5) % 13 < 5 && y % 8 === 3 + (t % 2)) k = Math.max(1, tone - 1);
    c.set(t * 16 + x, y, PLANK[k]);
  }
  return c;
}

export function wall({ paper, panel }) {
  const c = new Canvas(16, 32);
  for (let y = 0; y < 32; y++) for (let x = 0; x < 16; x++) {
    let col = (x >> 2) % 2 ? paper[0] : paper[1];
    if (y < 2) col = panel[0]; else if (y === 2) col = paper[2];
    if (y === 20) col = panel[2]; else if (y === 21) col = panel[1]; else if (y === 22) col = panel[0];
    else if (y > 22) col = x % 8 === 0 ? panel[0] : x % 8 === 1 ? panel[2] : panel[1];
    if (y > 29) col = y === 30 ? panel[0] : '#5a363a';
    c.set(x, y, col);
  }
  return c;
}
