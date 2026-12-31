// Small icons for the Awards and Experience pages. Saved in public/images.
import { Canvas } from './canvas.mjs';

const OUT = '#4a2c30';
const GOLD = ['#fff3b8', '#fbd468', '#e0a840', '#b57a34'];
const SILVER = ['#fbffff', '#cfd9da', '#a9b8c0', '#8796a4'];
const TEAL = ['#d9f5e4', '#8fd0b4', '#5fa892', '#3f7f74'];

const disc = (c, cx, cy, r, [hi, mid, lo, dark]) => {
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
    const d = Math.hypot(x, y);
    if (d > r + 0.3) continue;
    const rim = d > r - 1.2;
    c.set(cx + x, cy + y, rim ? (x + y < 0 ? hi : dark) : x + y > r * 0.75 ? lo : mid);
  }
};
const ribbon = (c, [a, b]) => {
  for (let y = 0; y < 8; y++) {
    c.rect(5 + (y >> 1), 1 + y, 4, 1, a); c.set(7 + (y >> 1), 1 + y, b);
    c.rect(16 - (y >> 1), 1 + y, 4, 1, a); c.set(17 - (y >> 1), 1 + y, b);
  }
};

function codeMedal() {
  const c = new Canvas(25, 26);
  ribbon(c, ['#c25c46', '#f3dfb0']); disc(c, 12, 16, 8, GOLD); c.outline(OUT);
  c.map(7, 13, ['..#.....#..', '.#.......#.', '#.........#', '.#.......#.', '..#.....#..'], { '#': OUT });
  c.map(11, 13, ['..#', '.#.', '.#.', '.#.', '#..'], { '#': OUT });
  return c;
}

function puzzleTrophy() {
  const c = new Canvas(25, 26), [hi, mid, lo, dark] = SILVER;
  // handles
  c.rect(2, 4, 4, 1, mid); c.rect(2, 5, 1, 4, mid); c.rect(3, 9, 1, 1, lo); c.rect(4, 10, 3, 1, lo);
  c.rect(19, 4, 4, 1, lo); c.rect(22, 5, 1, 4, lo); c.rect(21, 9, 1, 1, dark); c.rect(18, 10, 3, 1, dark);
  // cup
  const widths = [15, 13, 13, 13, 13, 13, 13, 13, 13, 11, 9, 7, 3];
  widths.forEach((w, j) => { const x = 12 - (w >> 1); c.rect(x, 2 + j, w, 1, mid); c.rect(x, 2 + j, 2, 1, hi); c.rect(x + w - 2, 2 + j, 2, 1, dark); });
  c.rect(5, 2, 15, 1, hi);
  c.rect(11, 15, 3, 4, lo); c.rect(8, 19, 9, 2, mid); c.rect(8, 19, 9, 1, hi); c.rect(6, 21, 13, 3, '#85523f'); c.rect(6, 21, 13, 1, '#a56c4c');
  c.outline(OUT);
  // puzzle piece: a knob on top and on the right, a notch below and on the left
  c.map(8, 3, ['...ooo...', '..obbbo..', 'ooobbbooo', 'obbbbbbbo', 'oobbbbbbo', '.obbbbbbo', 'oobbbbbbo', 'obbooobbo', 'oooo.oooo'], { o: OUT, b: '#e5813f' });
  c.rect(9, 6, 7, 1, '#fbc490'); c.rect(11, 4, 3, 1, '#fbc490');
  return c;
}

function dnaMedal() {
  const c = new Canvas(25, 26);
  ribbon(c, ['#5c7799', '#f3dfb0']); disc(c, 12, 16, 8, TEAL); c.outline(OUT);
  // two strands that cross twice, joined by rungs
  for (let j = 0; j < 13; j++) {
    const off = Math.round(3.4 * Math.cos((j * Math.PI) / 6)), y = 10 + j, wide = Math.abs(off);
    if (wide >= 2 && j % 2 === 0) c.rect(12 - wide, y, wide * 2 + 1, 1, '#fffaf0');
    c.rect(12 - off, y, 1, 1, '#c25c46'); c.rect(12 + off, y, 1, 1, OUT);
    if (wide < 3) { c.set(12 - off + (off > 0 ? 1 : -1), y, '#c25c46'); c.set(12 + off, y, OUT); }
  }
  return c;
}

function rocket() {
  const c = new Canvas(25, 26);
  const widths = [1, 3, 5, 5, 7, 7, 7, 7, 7, 7, 7, 7, 7, 5];
  widths.forEach((w, j) => {
    const x = 12 - (w >> 1), nose = j < 4;
    c.rect(x, 2 + j, w, 1, nose ? '#c25c46' : '#fbf1da');
    if (w > 1) { c.set(x, 2 + j, nose ? '#e58a6c' : '#fffdf6'); c.rect(x + w - (w > 5 ? 2 : 1), 2 + j, w > 5 ? 2 : 1, 1, nose ? '#96403a' : '#cdb9a4'); }
  });
  for (let j = 0; j < 6; j++) { const w = Math.min(4, j + 1); c.rect(9 - w, 11 + j, w, 1, '#c25c46'); c.rect(16, 11 + j, w, 1, '#96403a'); }
  c.rect(10, 16, 5, 1, '#8796a4');
  c.map(9, 17, ['.rrrrr.', '.ryyyr.', '.ryyyr.', '..ryr..', '..ryr..', '...r...'], { r: '#e5813f', y: '#fbd468' });
  c.outline(OUT);
  c.rect(11, 8, 3, 3, '#5c7799'); c.set(11, 8, '#b9dbe6'); c.rect(11, 7, 3, 1, OUT); c.rect(11, 11, 3, 1, OUT); c.rect(10, 8, 1, 3, OUT); c.rect(14, 8, 1, 3, OUT);
  return c;
}

function treeOfLife() { // branches ending in one coloured dot per group of species
  const c = new Canvas(25, 26), W = '#85523f';
  c.rect(11, 14, 3, 10, W); c.rect(9, 23, 7, 1, W);
  for (let k = 0; k < 7; k++) { c.rect(11 - k, 15 - k, 2, 2, W); c.rect(12 + k, 15 - k, 2, 2, W); }
  c.rect(12, 4, 2, 11, W); c.rect(4, 13, 7, 2, W); c.rect(14, 17, 7, 2, W);
  const dot = (x, y, hi, mid) => { c.rect(x + 1, y, 3, 5, mid); c.rect(x, y + 1, 5, 3, mid); c.rect(x + 1, y + 1, 2, 1, hi); };
  dot(10, 1, '#b9dbe6', '#5c8fb0'); dot(2, 5, '#f7c6cf', '#d07f92'); dot(18, 5, '#cfe6a8', '#7fa857'); dot(1, 12, '#fff3b8', '#fbd468'); dot(19, 15, '#fbc490', '#e5813f');
  c.outline(OUT);
  return c;
}

function flightDeal() { // a plane flying over a price tag
  const c = new Canvas(25, 26);
  c.map(1, 1, [
    '.........ww...........',
    '.........www..........',
    'bb........www.........',
    'bbb.......wwww........',
    'bbbwwwwwwwwwwwwwwwww..',
    '.wwwwwwwwwwwwwwkwkwww.',
    '..gggggggggggggggggggg',
    '........gggggg........',
    '.......ggggg..........',
    '......gggg............',
    '......ggg.............',
  ], { w: '#fffdf6', g: '#a9b8c0', b: '#5c7799', k: '#5c7799' });
  c.map(6, 14, ['...yyyyyyyyyyyyy', '..yyyyyyyyyyyyyy', '.yyyyyyyyyyyyyyy', 'yyyyyyyyyyyyyyyy', 'yyyyyyyyyyyyyyyy', 'yyyyyyyyyyyyyyyy', '.yyyyyyyyyyyyyyy', '..yyyyyyyyyyyyyy', '...ddddddddddddd'], { y: GOLD[1], d: GOLD[2] });
  c.outline(OUT);
  c.rect(8, 17, 2, 2, OUT);
  c.map(13, 14, ['..#..', '.####', '#.#..', '.###.', '..#.#', '####.', '..#..'], { '#': OUT });
  return c;
}

export const icons = () => ({
  'awards/usaco': codeMedal(), 'awards/logic': puzzleTrophy(), 'awards/biology': dnaMedal(), 'awards/conrad': rocket(),
  'experience/pellegrini': treeOfLife(), 'experience/rove': flightDeal(),
});
