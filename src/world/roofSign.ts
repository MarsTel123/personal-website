import Phaser from 'phaser';

// Same order as LETTERS in scripts/art/font.mjs
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&-'.! ";

/** A painted board on the front of the roof. `cx` is the house's centre, `base` the foot of its wall. */
export function drawRoofSign(scene: Phaser.Scene, name: string, cx: number, base: number) {
  if (!name) return;
  const text = name.toUpperCase();
  const w = text.length * 6 + 11, h = 15, x = Math.round(cx - w / 2), y = base - 49, depth = 10 + base + 0.1;
  const g = scene.add.graphics().setDepth(depth);
  g.fillStyle(0x3a2430, 0.3).fillRect(x + 2, y + h, w, 2);
  g.fillStyle(0x4a2a33).fillRect(x + 1, y, w - 2, h).fillRect(x, y + 1, w, h - 2);
  g.fillStyle(0xb57a4c).fillRect(x + 1, y + 1, w - 2, h - 2);
  g.fillStyle(0xecc487).fillRect(x + 1, y + 1, w - 2, 1);
  g.fillStyle(0xfcf1d6).fillRect(x + 3, y + 3, w - 6, h - 6);
  [...text].forEach((ch, i) => {
    const frame = LETTERS.indexOf(ch);
    if (frame >= 0) scene.add.image(x + 6 + i * 6, y + 4, 'font', frame).setOrigin(0).setDepth(depth + 0.1);
  });
}
