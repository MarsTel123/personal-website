import { Canvas, rng, clamp } from './canvas.mjs';

const LEAF = ['#35603f', '#477a45', '#5f964c', '#7fb055', '#a3c863', '#cfe07e'];
const BARK = ['#5c3a34', '#7d5240', '#a3714c', '#c4935f'];

/** Big leafy tree, 48x60, trunk base centred at the bottom. */
export function tree() {
  const c = new Canvas(48, 60);
  // trunk with flared roots
  for (let y = 38; y < 58; y++) {
    const flare = y > 53 ? y - 53 : 0;
    for (let x = 19 - flare; x <= 28 + flare; x++) {
      const u = (x - 19) / 9;
      let t = u < 0.2 ? 2 : u < 0.45 ? 3 : u < 0.75 ? 2 : 1;
      if ((x * 7 + (y >> 2) * 5) % 11 === 0) t -= 1;
      if (y < 46) t = Math.max(0, t - 1);
      c.set(x, y, BARK[clamp(t, 0, 3)]);
    }
  }
  c.set(18, 58, BARK[1]); c.set(23, 58, BARK[2]); c.set(24, 58, BARK[1]); c.set(29, 58, BARK[0]);

  // canopy: overlapping leaf clumps, each lit from the top left
  const clumps = [
    [24, 22, 17], [13, 27, 11], [35, 27, 11], [24, 33, 12], [15, 16, 11], [33, 16, 11], [24, 11, 10], [11, 33, 8], [37, 33, 8],
    [17, 24, 8], [30, 24, 9], [23, 17, 8], [24, 32, 8], [14, 32, 7], [33, 32, 7],
  ];
  const leaf = new Canvas(48, 60);
  for (let y = 0; y < 46; y++) for (let x = 0; x < 48; x++) {
    let best = null;
    clumps.forEach(([cx, cy, r], i) => {
      const dx = x - cx + 0.5, dy = y - cy + 0.5, n = (dx * dx + dy * dy) / (r * r);
      if (n > 1) return;
      const z = Math.sqrt(1 - n) * r + i * 0.9;
      if (!best || z > best.z) best = { z, light: (-dx * 0.55 - dy * 0.75) / r, rim: n };
    });
    if (!best) continue;
    const whole = ((24 - x) * 0.35 + (22 - y) * 0.65) / 24;
    // staggered leaf shapes break the bands into foliage
    const row = y >> 2, lx = (x + (row % 2) * 3) % 6, ly = y & 3;
    const leafy = ly === 0 && lx > 0 && lx < 4 ? 0.3 : ly === 3 && (lx === 0 || lx === 4 || lx === 5) ? -0.45 : 0;
    const v = 2.55 + best.light * 1.35 + whole * 1.3 + leafy * 1.5 - (best.rim > 0.86 ? 0.5 : 0);
    leaf.set(x, y, LEAF[clamp(Math.round(v), 0, 5)]);
  }
  c.blit(leaf, 0, 0);
  c.outline('#2b4636');
  return c;
}

export function treeShadow() {
  const c = new Canvas(52, 22);
  for (let y = 0; y < 22; y++) for (let x = 0; x < 52; x++) {
    if (((x - 26) / 25) ** 2 + ((y - 11) / 10) ** 2 <= 1) c.set(x, y, '#27452f', 90);
  }
  return c;
}
