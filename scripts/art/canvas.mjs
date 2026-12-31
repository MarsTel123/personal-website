// Tiny pixel canvas + PNG writer. No dependencies.
import { deflateSync, crc32 as zcrc } from 'node:zlib';
import { writeFileSync } from 'node:fs';

const rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];

const TABLE = Array.from({ length: 256 }, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n >>> 0;
});
const crc32 = zcrc ?? ((buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = TABLE[(c ^ b) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
});

export class Canvas {
  constructor(w, h) { this.w = w; this.h = h; this.d = new Uint8Array(w * h * 4); }
  inside(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h; }
  alpha(x, y) { return this.inside(x, y) ? this.d[(y * this.w + x) * 4 + 3] : 0; }
  set(x, y, hex, a = 255) {
    if (!this.inside(x, y) || !hex) return;
    this.d.set([...rgb(hex), a], (y * this.w + x) * 4);
  }
  clear(x, y) { if (this.inside(x, y)) this.d.fill(0, (y * this.w + x) * 4, (y * this.w + x) * 4 + 4); }
  rect(x, y, w, h, hex, a) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, hex, a); }
  /** Multiply existing opaque pixels, for shading on top of finished art. */
  shade(x, y, [r, g, b]) {
    if (!this.alpha(x, y)) return;
    const i = (y * this.w + x) * 4;
    this.d[i] *= r; this.d[i + 1] *= g; this.d[i + 2] *= b;
  }
  map(x, y, rows, pal, flip = false) {
    rows.forEach((row, j) => [...row].forEach((c, i) => {
      if (c === '.') return;
      if (!pal[c]) throw new Error(`No colour for "${c}" in row "${row}"`);
      this.set(x + (flip ? row.length - 1 - i : i), y + j, pal[c]);
    }));
  }
  blit(src, x, y) {
    for (let j = 0; j < src.h; j++) for (let i = 0; i < src.w; i++) {
      const k = (j * src.w + i) * 4;
      if (src.d[k + 3] && this.inside(x + i, y + j)) this.d.set(src.d.subarray(k, k + 4), ((y + j) * this.w + x + i) * 4);
    }
  }
  /** Put a 1px outline around everything drawn so far. */
  outline(hex) {
    const hit = [];
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
      if (!this.alpha(x, y) && (this.alpha(x - 1, y) || this.alpha(x + 1, y) || this.alpha(x, y - 1) || this.alpha(x, y + 1))) hit.push([x, y]);
    }
    hit.forEach(([x, y]) => this.set(x, y, hex));
  }
  save(path) {
    const raw = Buffer.alloc((this.w * 4 + 1) * this.h);
    for (let y = 0; y < this.h; y++) raw.set(this.d.subarray(y * this.w * 4, (y + 1) * this.w * 4), y * (this.w * 4 + 1) + 1);
    const chunk = (type, data) => {
      const body = Buffer.concat([Buffer.from(type), data]);
      const out = Buffer.alloc(body.length + 8);
      out.writeUInt32BE(data.length, 0); body.copy(out, 4); out.writeUInt32BE(crc32(body), body.length + 4);
      return out;
    };
    const head = Buffer.alloc(13);
    head.writeUInt32BE(this.w, 0); head.writeUInt32BE(this.h, 4); head.set([8, 6, 0, 0, 0], 8);
    writeFileSync(path, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]));
  }
}

/** Seeded random numbers, so rebuilding the art always gives the same files. */
export function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
