import { Canvas, clamp, rng } from './canvas.mjs';

const OUT = '#4a2a33';
const WOOD = ['#6b4036', '#8f5a40', '#b57a4c', '#d6a063', '#ecc487'];
const STONE = ['#6f6470', '#94868a', '#b8aba3', '#d9cfbe', '#efe7d6'];
const LEAF = ['#35603f', '#477a45', '#5f964c', '#7fb055', '#a3c863', '#cfe07e'];
const GLOW = ['#ffcb62', '#ffe998', '#fffbd8'];

/** A solid block seen from above and in front: top face, front face, bevels, outline. */
function block(c, x, y, w, top, front, ramp, grain = false) {
  c.rect(x, y, w, top + front, OUT);
  c.rect(x + 1, y + 1, w - 2, top - 1, ramp[3]);
  c.rect(x + 1, y + 1, w - 2, 1, ramp[4]); c.rect(x + 1, y + 1, 1, top - 1, ramp[4]);
  c.rect(x + w - 2, y + 2, 1, top - 2, ramp[2]);
  if (grain) for (let j = 4; j < top - 1; j += 3) for (let i = 3; i < w - 4; i++) if ((i * 3 + j * 7) % 17 < 9) c.set(x + i, y + j, ramp[2]);
  if (front > 1) {
    c.rect(x + 1, y + top, w - 2, front - 1, ramp[1]);
    c.rect(x + 1, y + top, w - 2, 1, ramp[2]);
    c.rect(x + 1, y + top + 1, 1, front - 2, ramp[2]);
    c.rect(x + 1, y + top + front - 2, w - 2, 1, ramp[0]);
  }
}

function leafBall(c, cx, cy, rx, ry, seed = 1) {
  for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
    const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry;
    if (dx * dx + dy * dy > 1) continue;
    const tex = ((x + ((y >> 1) % 2) * 2 + seed) % 4 === 0 ? 0.6 : 0) - (y % 2 && (x + seed) % 4 === 2 ? 0.5 : 0);
    c.set(x, y, LEAF[clamp(Math.round(2.6 - dx * 1.2 - dy * 1.7 + tex), 0, 5)]);
  }
}

function bush() {
  const c = new Canvas(18, 17);
  leafBall(c, 6, 10, 5, 5, 0); leafBall(c, 12, 10, 5, 5, 1); leafBall(c, 9, 8, 6, 6.5, 2);
  c.outline('#2b4636');
  return c;
}

function fence() { // tiles sideways
  const c = new Canvas(16, 16);
  const W = ['#b8a78e', '#dccdb0', '#f3e8cd', '#fff9e8'];
  c.rect(0, 5, 16, 4, OUT); c.rect(0, 6, 16, 2, W[2]); c.rect(0, 7, 16, 1, W[0]);
  c.rect(0, 10, 16, 4, OUT); c.rect(0, 11, 16, 2, W[2]); c.rect(0, 12, 16, 1, W[0]);
  for (const x of [1, 9]) {
    c.rect(x, 2, 6, 14, OUT); c.rect(x + 1, 1, 4, 1, OUT);
    c.rect(x + 1, 3, 4, 12, W[2]); c.rect(x + 1, 3, 1, 12, W[3]); c.rect(x + 4, 3, 1, 12, W[0]);
    c.rect(x + 2, 2, 2, 1, W[3]); c.rect(x + 1, 14, 4, 1, W[1]);
  }
  return c;
}

function soil(c) {
  c.rect(0, 2, 16, 14, '#8a5a42');
  for (let y = 3; y < 16; y += 4) { c.rect(0, y, 16, 1, '#a57352'); c.rect(0, y + 2, 16, 1, '#734836'); }
}
function vegetables() {
  const c = new Canvas(16, 18);
  soil(c);
  for (const [x, y] of [[4, 6], [12, 6], [4, 13], [12, 13]]) {
    leafBall(c, x, y, 3.6, 3.4, x);
    c.set(x - 1, y - 1, '#e6efae'); c.set(x, y - 1, '#e6efae'); c.set(x - 1, y, '#cfe07e');
    c.rect(x - 2, y + 3, 5, 1, '#5b3a34');
  }
  return c;
}
function flowerbed(sway = 0) {
  const c = new Canvas(16, 18);
  soil(c);
  const tones = [['#f79a86', '#d65d58'], ['#fff6e4', '#e2c9ac'], ['#fbd468', '#dc9a3e'], ['#c9a0cc', '#94678f']];
  [[1, 2], [6, 1], [11, 2], [3, 8], [8, 7], [12, 9]].forEach(([x, y], i) => {
    const [hi, lo] = tones[i % 4];
    c.rect(x + 1, y + 4, 1, 4, LEAF[1]); c.set(x, y + 5, LEAF[3]); c.set(x + 2, y + 6, LEAF[2]);
    const s = x + (i % 2 ? sway : -sway);
    c.rect(s, y, 3, 4, hi); c.set(s, y + 3, lo); c.set(s + 1, y + 3, lo); c.rect(s + 2, y + 1, 1, 3, lo);
    c.set(s + 1, y + 1, '#fff3b8');
  });
  return c;
}

function lantern() {
  const c = new Canvas(16, 38);
  c.rect(6, 14, 4, 20, OUT); c.rect(7, 14, 2, 20, '#7b6a72'); c.rect(7, 14, 1, 20, '#a3929a');
  c.rect(4, 33, 8, 4, OUT); c.rect(5, 34, 6, 2, '#7b6a72'); c.rect(5, 34, 6, 1, '#a3929a');
  c.rect(3, 4, 10, 11, OUT);
  for (let y = 5; y < 14; y++) for (let x = 4; x < 12; x++) c.set(x, y, GLOW[Math.hypot(x - 7, y - 8.5) < 2.4 ? 2 : Math.hypot(x - 7, y - 8.5) < 4 ? 1 : 0]);
  c.rect(4, 13, 8, 1, '#7b6a72');
  c.rect(2, 3, 12, 2, OUT); c.rect(4, 1, 8, 3, OUT); c.rect(5, 2, 6, 1, '#a3929a'); c.rect(3, 3, 10, 1, '#7b6a72'); c.rect(7, 0, 2, 1, OUT);
  return c;
}

function signpost() {
  const c = new Canvas(24, 28);
  c.rect(10, 1, 4, 26, OUT); c.rect(11, 2, 2, 24, WOOD[2]); c.rect(11, 2, 1, 24, WOOD[3]);
  const arm = (y, left) => {
    c.rect(left ? 3 : 1, y, 20, 7, OUT); c.rect(left ? 4 : 2, y + 1, 18, 5, WOOD[3]); c.rect(left ? 4 : 2, y + 1, 18, 1, WOOD[4]); c.rect(left ? 4 : 2, y + 5, 18, 1, WOOD[2]);
    const tip = left ? 2 : 21;
    c.rect(tip, y + 1, 1, 5, OUT); c.rect(left ? 1 : 22, y + 2, 1, 3, OUT);
    if (left) c.rect(2, y + 2, 1, 3, WOOD[3]); else c.rect(21, y + 2, 1, 3, WOOD[3]);
    c.rect(6, y + 3, 5, 1, WOOD[0]); c.rect(13, y + 3, 4, 1, WOOD[0]);
  };
  arm(4, true); arm(13, false);
  return c;
}

function well() {
  const c = new Canvas(36, 46);
  // posts and back rim
  for (const x of [4, 28]) { c.rect(x, 12, 4, 22, OUT); c.rect(x + 1, 12, 2, 22, WOOD[2]); c.rect(x + 1, 12, 1, 22, WOOD[3]); }
  c.rect(7, 16, 22, 3, OUT); c.rect(7, 17, 22, 1, WOOD[3]);
  c.rect(17, 18, 1, 7, '#e8d9b4');
  for (let y = 22; y < 46; y++) for (let x = 0; x < 36; x++) {
    const e = (r, cy, ry) => ((x + 0.5 - 18) / r) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1;
    const body = Math.abs(x + 0.5 - 18) <= 16 && y >= 29 && (y < 38 || e(16, 38, 7));
    if (e(16, 29, 7)) {
      if (e(11, 29, 4.2)) c.set(x, y, y < 28 ? '#3a4a5c' : y < 31 ? '#4f8f9c' : '#72bcbf');
      else if (e(12, 29, 5)) c.set(x, y, OUT);
      else c.set(x, y, e(15, 29, 6) ? (x + y < 42 ? STONE[4] : STONE[3]) : OUT);
    } else if (body) {
      const row = Math.floor((y - 30) / 4), edge = !e(15, 38, 6) && y >= 38 || Math.abs(x + 0.5 - 18) > 15;
      const joint = (y - 30) % 4 === 3 || (x + row * 3) % 7 === 0;
      c.set(x, y, edge ? OUT : joint ? STONE[0] : x < 12 ? STONE[3] : x < 24 ? STONE[2] : STONE[1]);
    }
  }
  // bucket
  c.rect(14, 23, 7, 6, OUT); c.rect(15, 24, 5, 4, WOOD[2]); c.rect(15, 24, 5, 1, WOOD[4]); c.rect(15, 26, 5, 1, STONE[1]);
  // little roof
  const R = ['#7a3436', '#a0453d', '#c25c46', '#db7a55', '#ee9d6c'];
  for (let y = 1; y < 15; y++) {
    const half = Math.round(9 + y * 0.62);
    for (let x = 18 - half; x < 18 + half; x++) {
      const edge = x === 18 - half || x === 17 + half || y === 1 || y === 14;
      const ly = (y - 2) % 4, u = (x + (((y - 2) >> 2) % 2) * 3) % 6;
      c.set(x, y, edge ? OUT : R[clamp((x < 14 ? 4 : x < 24 ? 3 : 2) - (ly === 3 || (ly === 2 && u === 0) ? 2 : 0), 0, 4)]);
    }
  }
  return c;
}

function bench() {
  const c = new Canvas(32, 20);
  for (const x of [3, 25]) { c.rect(x, 8, 4, 12, OUT); c.rect(x + 1, 9, 2, 10, WOOD[1]); }
  block(c, 1, 1, 30, 4, 3, WOOD);
  c.rect(4, 7, 2, 3, WOOD[1]); c.rect(26, 7, 2, 3, WOOD[1]);
  block(c, 0, 9, 32, 5, 3, WOOD);
  c.rect(1, 11, 30, 1, WOOD[2]);
  return c;
}

function bridge(front) {
  const c = new Canvas(64, 46);
  const arch = (x) => Math.round(3 * Math.sin((x / 63) * Math.PI));
  if (!front) for (let x = 2; x < 62; x++) {
    const a = arch(x), p = (x - 2) % 6;
    for (let y = 9; y < 42; y++) c.set(x, y - a, p === 5 ? WOOD[0] : p === 0 ? WOOD[4] : y > 38 ? WOOD[1] : (x * 7 + y * 3) % 23 === 0 ? WOOD[2] : WOOD[3]);
    c.set(x, 42 - a, OUT); c.set(x, 8 - a, OUT);
  }
  const y0 = front ? 32 : 1;
  for (let x = 1; x < 63; x++) {
    const a = arch(x);
    [OUT, WOOD[4], WOOD[2], OUT].forEach((col, j) => c.set(x, y0 + 3 + j - a, col));
  }
  for (const x of [1, 15, 30, 45, 58]) {
    const a = arch(x + 2);
    c.rect(x, y0 + 1 - a, 5, 12, OUT); c.rect(x + 1, y0 + 2 - a, 3, 10, WOOD[2]); c.rect(x + 1, y0 + 2 - a, 1, 10, WOOD[3]); c.rect(x + 1, y0 + 2 - a, 3, 1, WOOD[4]);
  }
  return c;
}

// ---------------------------------------------------------------- indoors

function window_() {
  const c = new Canvas(28, 20);
  c.rect(0, 0, 28, 18, OUT); c.rect(1, 1, 26, 16, WOOD[2]); c.rect(1, 1, 26, 1, WOOD[4]);
  for (let y = 3; y < 15; y++) for (let x = 3; x < 25; x++) {
    const hill = 11 - Math.round(2 * Math.sin(x / 4));
    c.set(x, y, y > hill ? (y > hill + 1 ? '#8db35a' : '#b3cc69') : y < 6 ? '#ffe9b0' : '#fff3cf');
  }
  c.rect(13, 3, 2, 12, WOOD[2]); c.rect(3, 8, 22, 1, WOOD[2]);
  for (const [x, d] of [[1, 1], [21, -1]]) for (let y = 1; y < 15; y++) for (let i = 0; i < 6; i++) {
    const w = y > 9 ? 6 : y > 6 ? 5 : 6, k = d > 0 ? i : 5 - i;
    if (k < w) c.set(x + i, y, k === w - 1 ? '#b5504a' : i % 3 === 0 ? '#ee9d86' : '#d97464');
  }
  c.rect(0, 17, 28, 3, OUT); c.rect(1, 17, 26, 2, WOOD[3]);
  return c;
}

const RUG = ['#9c4a45', '#c9685a', '#f5dfb2', '#d98268', '#7f9f86'];
function rug([edge, band, trim, field, mid] = RUG) {
  const c = new Canvas(64, 42);
  for (let y = 0; y < 42; y++) for (let x = 0; x < 64; x++) {
    const n = Math.sqrt(((x + 0.5 - 32) / 32) ** 2 + ((y + 0.5 - 21) / 21) ** 2);
    if (n > 1) continue;
    let col = n > 0.96 ? edge : n > 0.86 ? band : n > 0.8 ? trim : n > 0.55 ? field : n > 0.49 ? trim : mid;
    if (n < 0.49 && (x + y) % 6 === 0 && (x - y + 60) % 6 === 0) col = trim;
    c.set(x, y, col);
  }
  return c;
}

function mat() {
  const c = new Canvas(30, 13);
  c.rect(0, 0, 30, 13, '#6d4a3a'); c.rect(1, 1, 28, 11, '#a98a52');
  for (let y = 2; y < 11; y++) for (let x = 2; x < 28; x++) c.set(x, y, (x + y) % 3 ? '#c4a566' : '#b39355');
  c.rect(4, 3, 22, 1, '#e3cb8c'); c.rect(4, 9, 22, 1, '#e3cb8c');
  return c;
}

function bed() {
  const c = new Canvas(32, 46);
  c.rect(1, 0, 30, 14, OUT); c.rect(2, 1, 28, 12, WOOD[2]); c.rect(2, 1, 28, 2, WOOD[4]); c.rect(2, 4, 28, 1, WOOD[1]);
  c.rect(0, 9, 32, 37, OUT);
  c.rect(1, 10, 30, 28, '#fbf1da');
  c.rect(5, 11, 22, 9, '#cdb9a4'); c.rect(6, 10, 20, 9, '#fffaf0'); c.rect(7, 16, 18, 2, '#ecdfc9'); c.rect(6, 10, 20, 1, '#ffffff');
  // quilt: soft patchwork
  const Q = [['#8fb0a0', '#a9c6b0'], ['#f3dfb0', '#fbeecb'], ['#d98268', '#e99f82']];
  for (let y = 21; y < 40; y++) for (let x = 1; x < 31; x++) {
    const i = (x - 1) % 6, j = (y - 21) % 6, [lo, hi] = Q[(Math.floor((x - 1) / 6) + Math.floor((y - 21) / 6)) % 3];
    c.set(x, y, i === 0 || j === 0 ? hi : lo);
  }
  c.rect(1, 20, 30, 2, '#fffaf0'); c.rect(1, 22, 30, 1, '#b99f8c');
  for (let y = 22; y < 40; y++) { c.shade(29, y, [0.82, 0.78, 0.84]); c.shade(30, y, [0.82, 0.78, 0.84]); }
  c.rect(0, 38, 32, 8, OUT); c.rect(1, 39, 30, 6, WOOD[2]); c.rect(1, 39, 30, 1, WOOD[4]); c.rect(1, 44, 30, 1, WOOD[0]);
  return c;
}

function desk() {
  const c = new Canvas(48, 38);
  block(c, 0, 12, 48, 13, 13, WOOD, true);
  c.rect(17, 27, 14, 11, OUT); c.rect(18, 27, 12, 11, '#5a363a'); // knee space
  for (const x of [3, 33]) for (const y of [27, 32]) {
    c.rect(x, y, 12, 4, WOOD[0]); c.rect(x + 1, y, 10, 3, WOOD[2]); c.rect(x + 5, y + 1, 2, 1, '#fbd468');
  }
  // lamp
  c.rect(6, 14, 7, 4, OUT); c.rect(7, 15, 5, 2, '#d99a3c'); c.rect(9, 8, 1, 7, OUT);
  c.rect(4, 2, 11, 8, OUT); c.clear(4, 2); c.clear(14, 2); c.rect(5, 3, 9, 6, '#5a8a7c'); c.rect(5, 3, 9, 1, '#93c0a4'); c.rect(5, 8, 9, 1, GLOW[1]);
  // open book and paper
  c.rect(18, 14, 15, 8, OUT); c.rect(19, 14, 6, 7, '#fff6e0'); c.rect(26, 14, 6, 7, '#f3e3c0'); c.rect(25, 14, 1, 7, '#cbb08a');
  for (const y of [16, 18]) { c.rect(20, y, 4, 1, '#c2ab8e'); c.rect(27, y, 4, 1, '#b89f82'); }
  c.rect(36, 14, 6, 7, OUT); c.rect(37, 15, 4, 5, '#c9685a'); c.rect(37, 15, 4, 1, '#ee9d86'); // cup with pencils
  c.rect(37, 10, 1, 5, '#fbd468'); c.rect(39, 9, 1, 6, '#8fb0a0'); c.rect(40, 11, 1, 4, '#ee9d6c');
  return c;
}

function fireplace(f = 0) {
  const c = new Canvas(36, 48);
  c.rect(5, 0, 26, 18, OUT); c.rect(1, 15, 34, 33, OUT);
  const bricks = (x0, y0, w, h) => {
    for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) {
      const row = (y - y0) >> 2, joint = (y - y0) % 4 === 3 || (x + row * 4) % 8 === 0;
      c.set(x, y, joint ? STONE[0] : (y - y0) % 4 === 0 ? STONE[3] : x > x0 + w * 0.7 ? STONE[1] : STONE[2]);
    }
  };
  bricks(6, 0, 24, 15); bricks(2, 20, 32, 27);
  c.rect(0, 14, 36, 7, OUT); c.rect(1, 15, 34, 3, WOOD[3]); c.rect(1, 15, 34, 1, WOOD[4]); c.rect(1, 18, 34, 2, WOOD[1]);
  c.rect(5, 9, 5, 6, OUT); c.rect(6, 10, 3, 4, '#5a8a7c'); c.set(6, 10, '#93c0a4'); c.rect(6, 6, 3, 3, '#f79a86'); c.rect(7, 5, 1, 1, '#fff6e4');
  c.rect(26, 8, 4, 7, OUT); c.rect(27, 10, 2, 4, '#fff6e4'); c.rect(27, 7, 2, 2, GLOW[1]);
  // hearth and fire
  for (let y = 25; y < 46; y++) for (let x = 7; x < 29; x++) {
    const px = Math.abs(x + 0.5 - 18);
    if (y < 31 && Math.hypot(px / 11, (31 - y) / 6) > 1) continue;
    c.set(x, y, px > 9.5 || (y < 31 && Math.hypot(px / 9.6, (31 - y) / 4.8) > 1) ? OUT : y < 36 ? '#3a2430' : '#5c2f30');
  }
  const flame = (r, h, col) => { for (let y = 0; y < h; y++) { const w = r * Math.sqrt(1 - y / h) * (1 - 0.15 * Math.sin(y * 1.7)); for (let x = Math.ceil(18 - w); x < 18 + w; x++) c.set(x + (y > h * 0.6 ? 1 - f * 2 : 0), 42 - y, col); } };
  flame(7, 14 - f * 2, '#d65d3c'); flame(5.2, 10 + f, '#f39a45'); flame(3.4, 6.5, '#ffd968'); flame(1.6, 3, '#fffbd8');
  c.rect(10, 42, 16, 3, OUT); c.rect(11, 42, 14, 2, WOOD[1]); c.rect(11, 42, 14, 1, WOOD[2]); c.rect(16, 42, 3, 2, WOOD[0]);
  return c;
}

function chest() {
  const c = new Canvas(30, 25);
  block(c, 0, 1, 30, 12, 11, WOOD, true);
  for (const x of [4, 23]) { c.rect(x, 2, 3, 21, '#c98f3e'); c.rect(x, 2, 1, 21, '#f3d07e'); c.rect(x + 2, 13, 1, 10, '#9a6a34'); }
  c.rect(12, 11, 6, 7, OUT); c.rect(13, 12, 4, 5, '#f3d07e'); c.rect(14, 14, 2, 2, OUT);
  return c;
}

function plant() {
  const c = new Canvas(20, 31);
  leafBall(c, 6, 11, 5, 4.5, 0); leafBall(c, 14, 11, 5, 4.5, 1); leafBall(c, 10, 6.5, 5.5, 5.5, 2); leafBall(c, 10, 13, 6, 5, 3);
  c.outline('#2b4636');
  c.rect(4, 17, 12, 5, OUT); c.rect(5, 18, 10, 3, '#db7a55'); c.rect(5, 18, 10, 1, '#fbc490');
  c.rect(5, 21, 10, 10, OUT); c.rect(6, 21, 8, 9, '#c25c46'); c.rect(6, 21, 2, 9, '#db7a55'); c.rect(12, 21, 2, 9, '#a0453d'); c.rect(6, 21, 8, 1, '#7a3436');
  return c;
}

function lamp() {
  const c = new Canvas(18, 38);
  c.rect(8, 14, 3, 20, OUT); c.rect(9, 14, 1, 20, '#d99a3c');
  c.rect(4, 33, 11, 5, OUT); c.rect(5, 34, 9, 3, '#b97a34'); c.rect(5, 34, 9, 1, '#fbd468');
  for (let y = 1; y < 15; y++) {
    const half = Math.round(4.5 + y * 0.3);
    for (let x = 9 - half; x < 9 + half; x++) {
      const edge = x === 9 - half || x === 8 + half || y === 1 || y === 14;
      c.set(x, y, edge ? OUT : x < 6 ? '#fffbd8' : x < 12 ? '#ffe9a6' : '#f3c778');
    }
  }
  c.rect(5, 13, 8, 1, '#fffbd8');
  return c;
}

// Upright cabinet: a thin top, then a frame around shelves.
function cabinet(w, h, wood = WOOD) {
  const c = new Canvas(w, h);
  block(c, 0, 0, w, 6, h - 6, wood);
  c.rect(3, 8, w - 6, h - 12, OUT);
  c.rect(4, 9, w - 8, h - 14, wood[0]);
  return c;
}
const SPINES = [['#d98268', '#b5504a'], ['#8fb0a0', '#5a8a7c'], ['#f3d07e', '#cb9446'], ['#9dbbca', '#5c7799'], ['#c79bb2', '#8c5c82'], ['#fbf1da', '#cdb9a4']];
function bookshelf() {
  const c = cabinet(32, 46);
  const r = rng(8);
  for (const y0 of [9, 20, 31]) {
    for (let x = 4; x < 27;) {
      const w = 2 + Math.floor(r() * 2), h = 7 + Math.floor(r() * 3), [hi, lo] = SPINES[Math.floor(r() * 6)];
      if (r() < 0.1) { x += 2; continue; }
      const ww = Math.min(w, 28 - x);
      c.rect(x, y0 + 10 - h, ww, h, lo); c.rect(x, y0 + 10 - h, 1, h, hi); c.rect(x, y0 + 12 - h, ww, 1, hi);
      x += ww;
    }
    c.rect(4, y0 + 10, 24, 1, WOOD[3]);
  }
  return c;
}
function toolshelf() {
  const c = cabinet(32, 46, ['#4f5a68', '#6a7888', '#8796a4', '#a9b7c0', '#cfd9da']);
  const cog = (cx, cy, r, hi, lo) => { for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const n = Math.hypot(x, y), tooth = Math.round(Math.atan2(y, x) / (Math.PI / 4) * 2) % 2 === 0; if (n <= r - 0.6 || (tooth && n <= r + 0.7)) c.set(cx + x, cy + y, n < 1.2 ? OUT : x + y < 0 ? hi : lo); } };
  cog(9, 14, 4, '#f3d07e', '#cb9446'); cog(18, 15, 3, '#cfd9da', '#8796a4'); cog(24, 15, 2, '#ee9d6c', '#b5504a');
  for (const [x, a, b] of [[5, '#d98268', '#a0453d'], [11, '#8fb0a0', '#5a8a7c'], [17, '#f3d07e', '#cb9446'], [23, '#9dbbca', '#5c7799']]) { c.rect(x, 23, 4, 7, b); c.rect(x, 23, 2, 7, a); c.rect(x, 22, 4, 1, '#fbf1da'); }
  c.rect(5, 35, 10, 6, WOOD[2]); c.rect(5, 35, 10, 1, WOOD[4]); c.rect(17, 34, 10, 7, WOOD[1]); c.rect(17, 34, 10, 1, WOOD[3]); c.rect(20, 37, 4, 1, WOOD[0]);
  for (const y of [19, 30, 41]) c.rect(4, y, 24, 1, '#cfd9da');
  return c;
}
function pigeonholes() {
  const c = cabinet(48, 46);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) {
    const x = 4 + i * 8, y = 9 + j * 8;
    c.rect(x, y, 8, 8, WOOD[3]); c.rect(x + 1, y + 1, 7, 6, '#5a363a');
    const k = (i * 3 + j * 5) % 7;
    if (k < 5) { c.rect(x + 2, y + 3, 5, 4, ['#fffaf0', '#f3dfb0', '#cbdfdf', '#fffaf0', '#f0c9b8'][k]); c.rect(x + 2, y + 5, 5, 1, '#cdb9a4'); if (k % 2) c.set(x + 5, y + 4, '#c25c46'); }
  }
  return c;
}

function machine() { // brass-and-glass contraption
  const c = new Canvas(52, 66);
  const M = ['#3d5563', '#54758a', '#7396a6', '#9dbbc2', '#cfe3dd'], B = ['#80502e', '#a87038', '#cb9446', '#f3d07e'];
  // pipes
  for (const x of [5, 42]) { c.rect(x, 12, 6, 22, OUT); c.rect(x + 1, 12, 4, 22, B[2]); c.rect(x + 1, 12, 1, 22, B[3]); c.rect(x + 4, 12, 1, 22, B[1]); }
  c.rect(5, 9, 43, 6, OUT); c.rect(6, 10, 41, 4, B[2]); c.rect(6, 10, 41, 1, B[3]); c.rect(6, 13, 41, 1, B[1]);
  // body: sloping top, front
  block(c, 0, 30, 52, 9, 27, M);
  // glass dome with a glowing core
  for (let y = 0; y < 38; y++) for (let x = 11; x < 41; x++) {
    const n = Math.hypot((x + 0.5 - 26) / 14, y < 15 ? (y + 0.5 - 15) / 14.5 : 0);
    if (n > 1) continue;
    const g = Math.hypot(x + 0.5 - 26, (y - 20) * 0.8);
    let col = g < 3.5 ? '#ffffee' : g < 6 ? '#fff3a8' : g < 9 ? '#ffd66e' : g < 12 ? '#8fd8c8' : '#5aa9ac';
    if (x < 17 && x > 14 && y > 7 && y < 26) col = '#d8f5e6';
    c.set(x, y, n > 0.92 ? OUT : col);
  }
  c.rect(10, 34, 32, 5, OUT); c.rect(11, 35, 30, 3, B[2]); c.rect(11, 35, 30, 1, B[3]);
  // panel: screen, dials, lights
  c.rect(5, 43, 19, 13, OUT); c.rect(6, 44, 17, 11, '#2f5a55'); c.rect(6, 44, 17, 1, '#4f8f80');
  [5, 4, 4, 6, 3, 2, 4, 6, 7, 5, 4, 3, 4, 5, 5].forEach((v, i) => c.set(7 + i, 45 + v, '#b8f5c0'));
  for (const [x, a] of [[28, 0], [37, 1]]) { for (let y = 0; y < 8; y++) for (let i = 0; i < 8; i++) { const n = Math.hypot(i - 3.5, y - 3.5); if (n < 4.2) c.set(x + i, 43 + y, n > 3.2 ? OUT : '#fbf1da'); } c.set(x + 3, 46, '#c25c46'); c.set(x + 4 + a, 45 - a + 1, '#c25c46'); c.set(x + 4, 47, OUT); }
  [['#ee7a5c', 28], ['#ffd968', 33], ['#9be08a', 38], ['#ffd968', 43]].forEach(([col, x]) => { c.rect(x, 54, 4, 4, OUT); c.rect(x + 1, 55, 2, 2, col); });
  c.rect(5, 59, 42, 1, M[2]); c.rect(5, 61, 42, 1, M[0]);
  return c;
}

function workbench() {
  const c = new Canvas(48, 36);
  block(c, 0, 10, 48, 13, 6, WOOD, true);
  for (const x of [2, 41]) { c.rect(x, 28, 5, 8, OUT); c.rect(x + 1, 28, 3, 7, WOOD[2]); }
  c.rect(7, 31, 34, 3, OUT); c.rect(7, 32, 34, 1, WOOD[1]);
  c.rect(4, 13, 11, 3, OUT); c.rect(5, 14, 9, 1, WOOD[1]); c.rect(12, 11, 5, 7, OUT); c.rect(13, 12, 3, 5, STONE[2]); c.rect(13, 12, 3, 1, STONE[4]); // hammer
  c.rect(21, 12, 8, 9, OUT); c.rect(22, 13, 6, 7, '#9dbbca'); c.rect(22, 13, 6, 1, '#cbdfdf'); c.rect(23, 15, 4, 1, '#fbf1da'); c.rect(23, 17, 3, 1, '#fbf1da'); // blueprint
  c.rect(33, 4, 10, 15, OUT); c.rect(34, 5, 8, 13, '#a0453d'); c.rect(34, 5, 8, 2, '#db7a55'); c.rect(35, 9, 6, 4, '#fbf1da'); c.rect(35, 15, 6, 1, '#f3d07e'); // small radio
  return c;
}

function crates(label) {
  const c = new Canvas(32, 38);
  const crate = (x, y, w, top, front, wood) => { block(c, x, y, w, top, front, wood); };
  if (label) { // parcels
    const P = ['#8a5a3c', '#b98a58', '#d0a26c', '#e4bd88', '#f3d7a8'];
    crate(0, 18, 19, 8, 12, P); crate(17, 22, 15, 6, 10, P); crate(4, 5, 14, 7, 9, P);
    for (const [x, y, h] of [[8, 19, 18], [24, 23, 14], [10, 6, 14]]) { c.rect(x, y, 2, h, '#c25c46'); c.rect(x, y, 1, h, '#ee9d86'); }
    c.rect(12, 30, 5, 4, '#fffaf0'); c.rect(12, 32, 4, 1, '#cdb9a4');
  } else {
    crate(1, 16, 30, 9, 13, WOOD);
    c.rect(3, 18, 26, 6, '#5a363a');
    for (const [x, col, hi] of [[4, '#cb9446', '#f3d07e'], [11, '#5c7799', '#9dbbca'], [18, '#8796a4', '#cfd9da'], [24, '#a0453d', '#db7a55']]) { c.rect(x, 15, 5, 8, OUT); c.rect(x + 1, 16, 3, 7, col); c.rect(x + 1, 16, 1, 7, hi); }
    c.rect(2, 31, 28, 1, WOOD[0]);
  }
  return c;
}

function bookstand() {
  const c = new Canvas(26, 32);
  c.rect(10, 14, 6, 15, OUT); c.rect(11, 14, 4, 14, WOOD[1]); c.rect(11, 14, 1, 14, WOOD[3]);
  c.rect(5, 27, 16, 5, OUT); c.rect(6, 28, 14, 3, WOOD[2]); c.rect(6, 28, 14, 1, WOOD[4]);
  c.rect(1, 3, 24, 15, OUT); c.rect(2, 4, 22, 13, '#a0453d'); c.rect(2, 16, 22, 1, '#7a3436');
  c.rect(3, 2, 9, 12, '#fffaf0'); c.rect(14, 2, 9, 12, '#fbf1da'); c.rect(12, 3, 2, 12, '#cbb08a'); c.rect(3, 1, 9, 1, OUT); c.rect(14, 1, 9, 1, OUT);
  for (const y of [4, 6, 8, 10]) { c.rect(4, y, 7, 1, '#c2ab8e'); if (y > 6) c.rect(15, y, 7, 1, '#c2ab8e'); }
  c.rect(16, 4, 5, 3, '#8fb0a0'); c.rect(21, 14, 2, 6, '#d65d58');
  return c;
}

function armchair() {
  const c = new Canvas(30, 32);
  const R = ['#3f5f4c', '#54805f', '#6f9d72', '#8fb98a', '#b5d6a4'];
  block(c, 3, 0, 24, 13, 6, R);
  block(c, 5, 14, 20, 8, 9, R);
  for (const x of [0, 23]) block(c, x, 9, 7, 8, 14, R);
  c.rect(11, 9, 8, 7, OUT); c.rect(12, 10, 6, 5, '#f3d07e'); c.rect(12, 10, 6, 1, '#fcebae'); c.rect(14, 12, 2, 2, '#cb9446');
  return c;
}
function bookpile() {
  const c = new Canvas(20, 26);
  let y = 19;
  [[1, 17, 0], [2, 15, 3], [1, 16, 2], [4, 13, 4], [3, 14, 1]].forEach(([x, w, k], i) => {
    const [hi, lo] = SPINES[k];
    c.rect(x, y, w, i === 4 ? 6 : 6, OUT); c.rect(x + 1, y + 1, w - 2, 4, lo); c.rect(x + 1, y + 1, w - 2, 1, hi); c.rect(x + w - 4, y + 2, 2, 3, '#fbf1da');
    y -= i === 3 ? 4 : 4;
  });
  return c;
}

function easel() {
  const c = new Canvas(34, 48);
  c.rect(15, 0, 4, 44, OUT); c.rect(16, 1, 2, 42, WOOD[2]);
  for (let y = 26; y < 48; y++) { const d = Math.round((y - 26) * 0.32); for (const x of [6 - d + 1, 25 + d - 1]) { c.rect(x, y, 4, 1, OUT); if (y < 47) { c.set(x + 1, y, WOOD[3]); c.set(x + 2, y, WOOD[2]); } } }
  c.rect(2, 3, 30, 27, OUT); c.rect(3, 4, 28, 25, '#fffaf0');
  for (let y = 6; y < 27; y++) for (let x = 5; x < 29; x++) { // a little landscape in progress
    const hill = 17 - Math.round(3 * Math.sin(x / 5)), near = 21 + Math.round(2 * Math.sin(x / 4 + 2));
    c.set(x, y, Math.hypot(x - 21, y - 11) < 3.4 ? '#fff3b8' : y > near ? '#7fb055' : y > hill ? '#8fb0a0' : y < 10 ? '#f0a27a' : '#fbd08a');
  }
  for (const [x, y] of [[26, 24], [27, 24], [27, 25], [26, 26], [28, 23], [25, 25]]) c.set(x, y, '#fffaf0');
  c.rect(1, 30, 32, 4, OUT); c.rect(2, 31, 30, 2, WOOD[3]); c.rect(2, 31, 30, 1, WOOD[4]);
  return c;
}
function trophies() { // glass-fronted cabinet of cups and medals
  const c = cabinet(32, 46);
  c.rect(4, 9, 24, 32, '#5a363a');
  const cup = (x, y, hi, mid, lo) => {
    c.rect(x, y, 7, 1, hi); c.rect(x + 1, y + 1, 5, 3, mid); c.rect(x + 1, y + 1, 1, 3, hi); c.rect(x + 5, y + 1, 1, 3, lo);
    c.set(x, y + 1, mid); c.set(x + 6, y + 1, lo); c.set(x, y + 2, mid); c.set(x + 6, y + 2, lo);
    c.rect(x + 2, y + 4, 3, 1, lo); c.rect(x + 3, y + 5, 1, 2, mid); c.rect(x + 1, y + 7, 5, 2, lo); c.rect(x + 1, y + 7, 5, 1, mid);
  };
  const gold = ['#fff3b8', '#fbd468', '#cb9446'], silver = ['#fbffff', '#cfd9da', '#8796a4'], bronze = ['#fbc490', '#db8a55', '#a0563d'];
  cup(12, 11, ...gold); cup(5, 22, ...silver); cup(20, 22, ...bronze);
  for (const [x, r] of [[6, '#c25c46'], [22, '#5c7799']]) { c.rect(x, 11, 4, 3, r); c.rect(x + 1, 14, 2, 1, r); c.rect(x, 15, 4, 4, gold[1]); c.set(x, 15, gold[0]); c.set(x + 3, 18, gold[2]); }
  c.rect(13, 23, 6, 8, WOOD[1]); c.rect(14, 24, 4, 6, '#fbf1da'); c.set(15, 27, '#c25c46'); c.rect(15, 25, 2, 1, '#cdb9a4');
  c.rect(6, 34, 8, 6, WOOD[2]); c.rect(7, 35, 6, 4, '#fbf1da'); c.rect(8, 36, 4, 1, '#cdb9a4'); cup(18, 32, ...gold);
  for (const y of [20, 31, 41]) c.rect(4, y, 24, 1, WOOD[3]);
  return c;
}
function piano() {
  const c = new Canvas(48, 42);
  const P = ['#4a2c30', '#6b4036', '#85523f', '#a56c4c', '#c48a60'];
  block(c, 0, 0, 48, 7, 34, P);
  c.rect(4, 10, 18, 9, P[2]); c.rect(26, 10, 18, 9, P[2]);
  c.rect(15, 8, 18, 11, OUT); c.rect(16, 9, 16, 9, '#fffaf0'); c.rect(24, 9, 1, 9, '#cdb9a4'); for (const y of [11, 14]) { c.rect(17, y, 6, 1, '#9b8a86'); c.rect(26, y, 5, 1, '#9b8a86'); }
  c.rect(0, 20, 48, 10, OUT); c.rect(1, 21, 46, 1, P[4]); c.rect(3, 22, 42, 6, '#fffaf0'); c.rect(3, 27, 42, 1, '#cdb9a4');
  for (let x = 3; x < 45; x += 3) { c.rect(x + 2, 22, 1, 6, '#cdb9a4'); if (![2, 6].includes(((x - 3) / 3) % 7)) c.rect(x + 2, 22, 1, 4, OUT); }
  c.rect(1, 28, 46, 1, P[3]); c.rect(22, 37, 2, 3, '#f3d07e'); c.rect(25, 37, 2, 3, '#f3d07e');
  return c;
}
function guitar() {
  const c = new Canvas(20, 38);
  c.rect(8, 0, 4, 5, WOOD[0]); c.rect(9, 4, 2, 14, WOOD[1]); c.set(7, 1, STONE[3]); c.set(12, 1, STONE[3]); c.set(7, 3, STONE[3]); c.set(12, 3, STONE[3]);
  for (let y = 14; y < 35; y++) for (let x = 1; x < 19; x++) {
    const up = Math.hypot((x + 0.5 - 10) / 5.8, (y - 18.5) / 4.8), lo = Math.hypot((x + 0.5 - 10) / 7.8, (y - 28) / 6.6), n = Math.min(up, lo);
    if (n <= 1) c.set(x, y, n > 0.84 ? '#a86c3e' : x + y < 32 ? '#f3c070' : '#e0a052');
  }
  for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) if (Math.hypot(x - 2, y - 2) < 2.5) c.set(8 + x, 21 + y, OUT);
  c.rect(9, 5, 1, 24, '#fbf1da'); c.rect(7, 29, 6, 2, WOOD[0]);
  c.outline(OUT);
  c.rect(3, 34, 3, 4, OUT); c.rect(14, 34, 3, 4, OUT);
  return c;
}
function paints() {
  const c = new Canvas(32, 32);
  block(c, 0, 10, 32, 12, 5, ['#8c6a58', '#c9ab92', '#e2c9b0', '#f3e0cc', '#fff4e4']);
  for (const x of [2, 26]) { c.rect(x, 26, 4, 6, OUT); c.rect(x + 1, 26, 2, 5, '#c9ab92'); }
  for (let y = 12; y < 20; y++) for (let x = 3; x < 17; x++) { const n = Math.hypot((x - 9.5) / 6.8, (y - 15.5) / 3.8); if (n < 1) c.set(x, y, n > 0.82 ? OUT : WOOD[3]); }
  [[5, 15, '#d65d58'], [8, 13, '#fbd468'], [11, 13, '#6a9c4e'], [13, 15, '#5c7799'], [9, 17, '#fffaf0']].forEach(([x, y, k]) => c.rect(x, y, 2, 2, k));
  c.rect(21, 10, 8, 10, OUT); c.rect(22, 11, 6, 8, '#9dbbca'); c.rect(22, 11, 2, 8, '#cbdfdf');
  [[22, 3, '#d65d58'], [24, 1, '#fbd468'], [27, 4, '#8c5c82']].forEach(([x, y, k]) => { c.rect(x, y, 1, 10 - y, WOOD[1]); c.rect(x, y - 1, 1, 3, k); c.rect(x + 1, y, 1, 2, k); });
  return c;
}

function counter() { // long counter with a letterbox on it
  const c = new Canvas(64, 48);
  block(c, 0, 20, 64, 11, 17, WOOD);
  for (let x = 4; x < 58; x += 14) { c.rect(x, 34, 12, 11, WOOD[0]); c.rect(x + 1, 35, 10, 9, WOOD[2]); c.rect(x + 1, 35, 10, 1, WOOD[3]); }
  // letterbox
  c.rect(23, 5, 18, 22, OUT); c.rect(25, 3, 14, 3, OUT); c.rect(24, 6, 16, 20, '#c25c46'); c.rect(26, 4, 12, 2, '#ee9d6c'); c.rect(24, 6, 16, 2, '#ee9d6c'); c.rect(24, 8, 2, 18, '#db7a55'); c.rect(37, 8, 3, 18, '#a0453d');
  c.rect(27, 10, 10, 3, OUT); c.rect(29, 6, 7, 6, '#fffaf0'); c.rect(29, 6, 7, 1, OUT); c.set(34, 8, '#c25c46'); c.rect(28, 16, 8, 6, '#fbf1da'); c.rect(28, 16, 8, 1, '#cdb9a4'); c.set(29, 17, '#cdb9a4'); c.set(30, 18, '#cdb9a4'); c.rect(31, 19, 2, 1, '#cdb9a4'); c.set(33, 18, '#cdb9a4'); c.set(34, 17, '#cdb9a4');
  // bell and letters
  c.rect(48, 22, 9, 6, OUT); c.rect(49, 23, 7, 3, '#f3d07e'); c.rect(49, 26, 7, 1, '#a87038'); c.rect(52, 21, 1, 1, OUT); c.set(50, 23, '#fffbd8');
  c.rect(6, 22, 12, 7, OUT); c.rect(7, 22, 10, 6, '#fffaf0'); c.rect(7, 25, 10, 1, '#cdb9a4'); c.rect(14, 23, 2, 2, '#5c7799');
  return c;
}
function mailbag() {
  const c = new Canvas(22, 26);
  c.rect(5, 1, 7, 9, '#fffaf0'); c.rect(11, 3, 7, 8, '#f3dfb0'); c.rect(7, 3, 2, 2, '#c25c46'); c.rect(14, 5, 2, 2, '#5c7799');
  for (let y = 8; y < 25; y++) { const half = 7 + Math.min(3, (y - 8) * 0.35) - (y > 22 ? y - 22 : 0); for (let x = Math.ceil(11 - half); x < 11 + half; x++) c.set(x, y, y < 11 ? '#6f8fa6' : x < 6 ? '#9dbbca' : x < 15 ? '#7a98b4' : '#5c7799'); }
  c.rect(7, 14, 8, 6, '#fbf1da'); c.rect(7, 14, 8, 1, '#cdb9a4'); c.set(8, 15, '#cdb9a4'); c.set(9, 16, '#cdb9a4'); c.rect(10, 17, 2, 1, '#cdb9a4'); c.set(12, 16, '#cdb9a4'); c.set(13, 15, '#cdb9a4');
  c.outline(OUT);
  return c;
}

export const props = () => ({
  bookshelf: bookshelf(), toolshelf: toolshelf(), pigeonholes: pigeonholes(), machine: machine(), workbench: workbench(), crate: crates(false), parcels: crates(true),
  bookstand: bookstand(), armchair: armchair(), bookpile: bookpile(), easel: easel(), trophies: trophies(), piano: piano(), guitar: guitar(), paints: paints(), counter: counter(), mailbag: mailbag(),
  'rug-blue': rug(['#465a7c', '#5c7799', '#f3dfb0', '#8fabc0', '#d9a066']), 'rug-green': rug(['#4d6b45', '#68894f', '#f3dfb0', '#93b077', '#c9685a']),
  'rug-plum': rug(['#6c4468', '#8c5c82', '#fbeecb', '#c79bb2', '#f0c987']), 'rug-mint': rug(['#5a8a7c', '#7fae9c', '#fffaf0', '#b9d8c4', '#d98268']),
  bush: bush(), fence: fence(), vegetables: vegetables(), flowerbed: flowerbed(), 'flowerbed-2': flowerbed(1), lantern: lantern(), signpost: signpost(),
  well: well(), bench: bench(), bridge: bridge(false), 'bridge-front': bridge(true),
  window: window_(), rug: rug(), mat: mat(), bed: bed(), desk: desk(), fireplace: fireplace(), 'fireplace-2': fireplace(1), chest: chest(), plant: plant(), lamp: lamp(),
});
