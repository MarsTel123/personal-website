import Phaser from 'phaser';
import { TILE } from '../screen';
import type { Grid } from './grid';

export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rnd = Phaser.Math.Between;
const SKY = 5000; // depth above every object

/** Small background life outdoors: smoke, butterflies, sparkles and falling leaves. */
export function startAmbience(scene: Phaser.Scene, grid: Grid) {
  if (calm || grid.map.exits) return;

  for (const h of grid.map.houses ?? []) {
    const x = h.x * TILE + 66, y = (h.y + 1) * TILE - 98, depth = 10 + (h.y + 1) * TILE + 0.2;
    scene.time.addEvent({ delay: 620, loop: true, startAt: rnd(0, 600), callback: () => {
      const puff = scene.add.image(x + rnd(-1, 1), y, 'puff').setScale(0.4).setAlpha(0.85).setDepth(depth);
      scene.tweens.add({ targets: puff, x: x + rnd(10, 20), y: y - rnd(26, 36), scale: 1.1, alpha: 0, duration: 2900, onComplete: () => puff.destroy() });
    } });
  }

  const water: [number, number][] = [], trees: [number, number][] = [];
  grid.map.ground.forEach((row, y) => [...row].forEach((c, x) => c === '~' && water.push([x, y])));
  for (const o of grid.objects) if (o.type === 'tree') trees.push([(o.x + 1) * TILE, (o.y + 1) * TILE]);

  if (water.length) scene.time.addEvent({ delay: 170, loop: true, callback: () => {
    const [x, y] = Phaser.Math.RND.pick(water);
    const s = scene.add.image(x * TILE + rnd(4, 12), y * TILE + rnd(4, 12), 'sparkle', 0).setDepth(0.5);
    scene.time.delayedCall(140, () => s.setFrame(1));
    scene.time.delayedCall(340, () => s.setFrame(0));
    scene.time.delayedCall(480, () => s.destroy());
  } });

  if (trees.length) scene.time.addEvent({ delay: 420, loop: true, callback: () => {
    const [tx, ground] = Phaser.Math.RND.pick(trees);
    const x = tx + rnd(-18, 18), leaf = scene.add.image(x, ground - rnd(24, 40), 'leaf', rnd(0, 1)).setDepth(10 + ground + 0.3);
    const fall = rnd(2200, 3200);
    scene.tweens.add({ targets: leaf, y: ground + rnd(-4, 6), duration: fall });
    scene.tweens.add({ targets: leaf, x: x + rnd(8, 14), duration: 640, yoyo: true, repeat: -1, ease: 'Sine.inOut', onYoyo: () => leaf.setFrame(1), onRepeat: () => leaf.setFrame(0) });
    scene.time.delayedCall(fall + 900, () => { scene.tweens.killTweensOf(leaf); leaf.destroy(); });
  } });

  const beds = grid.objects.filter((o) => o.type === 'flowerbed');
  [0xffffff, 0xffd968, 0xf6a58c, 0xc9b4ee].forEach((tint, i) => {
    if (!beds.length) return;
    const home = beds[Math.floor((i * beds.length) / 4)];
    const hx = home.x * TILE + 8, hy = home.y * TILE;
    const b = scene.add.image(hx, hy, 'butterfly', 0).setTint(tint).setDepth(SKY);
    scene.time.addEvent({ delay: 130, loop: true, callback: () => b.setFrame(Number(b.frame.name) ? 0 : 1) });
    const flit = () => scene.tweens.add({
      targets: b, x: hx + rnd(-34, 34), y: hy + rnd(-22, 26), duration: rnd(1300, 2400), ease: 'Sine.inOut', delay: rnd(0, 500), onComplete: flit,
    });
    flit();
  });
}
