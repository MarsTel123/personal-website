import { Canvas } from './canvas.mjs';
import { LETTERS, font } from './font.mjs';

function puff() {
  const c = new Canvas(10, 10);
  for (let y = 0; y < 10; y++) for (let x = 0; x < 10; x++) if (Math.hypot(x - 4.5, y - 4.5) < 4.9) c.set(x, y, x + y < 8 ? '#fffaf0' : x + y < 12 ? '#efe3d8' : '#d5c6c6', 215);
  return c;
}
function butterfly() { // two frames: open, closed
  const c = new Canvas(16, 7);
  const pal = { K: '#4a2a33', a: '#ffffff', b: '#e6e0ea' };
  c.map(0, 0, ['aa...aa.', 'aaa.aaa.', '.aaKaa..', '..bKb...', '.bb.bb..'], pal);
  c.map(8, 0, ['..a.a...', '..aaa...', '..aKa...', '..bKb...', '...b....'], pal);
  return c;
}
function leaf() {
  const c = new Canvas(10, 5);
  const pal = { a: '#f0b45a', b: '#d98a42', c: '#b5653c' };
  c.map(0, 0, ['.ab..', 'aabb.', '.bbc.', '...c.'], pal); c.map(5, 0, ['.....', 'aab..', '.bbbc', '.....'], pal);
  return c;
}
function sparkle() {
  const c = new Canvas(10, 5);
  c.set(2, 2, '#ffffff');
  c.map(5, 0, ['..a..', '..a..', 'aaaaa', '..a..', '..a..'], { a: '#f4fff8' });
  return c;
}
function cloud() {
  const c = new Canvas(88, 34);
  const blobs = [[20, 21, 11], [34, 14, 13], [50, 16, 14], [66, 21, 11], [44, 23, 10]];
  for (let y = 0; y < 30; y++) for (let x = 0; x < 88; x++) {
    let light = -9;
    for (const [bx, by, r] of blobs) if (Math.hypot(x - bx, y - by) <= r) light = Math.max(light, (by - y) / r + (bx - x) / r / 2);
    if (light < -8) continue;
    c.set(x, y, light > 0.35 ? '#fffaf0' : light > -0.2 ? '#ffeed2' : '#f7cfae', 225);
  }
  return c;
}
/** Logo letters: the sign alphabet at three times the size, with a bevel and outline. */
function logo() {
  const small = font(), W = 21, H = 28, c = new Canvas(LETTERS.length * W, H);
  for (let i = 0; i < LETTERS.length; i++) {
    const g = new Canvas(W, H);
    const on = (x, y) => x >= 0 && y >= 0 && x < 5 && y < 7 && small.alpha(i * 6 + x, y) > 0;
    for (let y = 0; y < 21; y++) for (let x = 0; x < 15; x++) {
      const gx = Math.floor(x / 3), gy = Math.floor(y / 3);
      if (!on(gx, gy)) continue;
      const top = y % 3 === 0 && !on(gx, gy - 1), low = y % 3 === 2 && !on(gx, gy + 1);
      g.set(x + 3, y + 2, top ? '#fffbe0' : low ? '#d9803f' : y < 8 ? '#ffe28a' : y < 14 ? '#ffd066' : '#f7b04c');
    }
    g.outline('#5a2f33'); g.outline('#5a2f33');
    const out = new Canvas(W, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (g.alpha(x, y)) out.set(x, y + 2, '#3a2030');
    out.blit(g, 0, 0);
    c.blit(out, i * W, 0);
  }
  return c;
}
/** Big arrow that hangs over the main object of a room. */
function marker() {
  const c = new Canvas(17, 18);
  for (let y = 0; y < 14; y++) {
    const half = y < 6 ? 3 : 7 - (y - 6);
    for (let x = 8 - half; x <= 8 + half; x++) if (half >= 0) c.set(x, y + 2, y === 0 || (y === 6 && Math.abs(x - 8) > 3) ? '#fffbd8' : x < 7 ? '#ffe07a' : x < 10 ? '#ffc94f' : '#f0a03c');
  }
  c.outline('#5a2f33');
  return c;
}
export const ambient = () => ({ marker: marker(), puff: puff(), butterfly: butterfly(), leaf: leaf(), sparkle: sparkle(), cloud: cloud(), logo: logo() });
