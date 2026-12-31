import Phaser from 'phaser';
import { houseNames } from '../content';
import { OBJECTS } from '../maps/objects';
import { TILE } from '../screen';
import type { Grid } from './grid';
import { drawRoofSign } from './roofSign';

/** Swap between an image and its "-2" version. */
function animate(scene: Phaser.Scene, img: Phaser.GameObjects.Image, key: string, delay: number) {
  let on = false;
  scene.time.addEvent({ delay, loop: true, callback: () => { on = !on; img.setTexture(on ? `${key}-2` : key); } });
}

export function drawObjects(scene: Phaser.Scene, grid: Grid) {
  for (const h of grid.map.houses ?? []) {
    const name = (houseNames as Record<string, string>)[h.id] ?? '';
    drawRoofSign(scene, name, (h.x + 2.5) * TILE, (h.y + 1) * TILE);
  }
  for (const o of grid.objects) {
    const spec = OBJECTS[o.type];
    const cx = (o.x + spec.w / 2) * TILE, base = (o.y + 1) * TILE, dy = spec.dy ?? 0;
    const img = scene.add.image(cx, base + dy, spec.image).setOrigin(0.5, 1).setDepth(spec.flat ? 1 : 10 + base);
    if (spec.frames) animate(scene, img, spec.image, spec.frames);
    if (spec.front) scene.add.image(cx, base + dy, `${spec.image}-front`).setOrigin(0.5, 1).setDepth(10 + base + 0.8);
    if (spec.shadow === 'cottage') scene.add.image(o.x * TILE, base - 43, 'cottage-shadow').setOrigin(0).setDepth(1.5);
    if (spec.shadow === 'tree') scene.add.image(cx + 4, base - 3, 'tree-shadow').setDepth(1.5);
    if (spec.shadow === 'oval') scene.add.image(cx + 2, base - 4, 'shadow').setDepth(1.5);
    if (spec.shadow === 'box') scene.add.rectangle(o.x * TILE + 4, base - 13, spec.w * TILE, 14, 0x3a2c34, 0.28).setOrigin(0).setDepth(1.5);
  }
}
