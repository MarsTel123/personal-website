import Phaser from 'phaser';
import { TILE } from '../screen';
import type { Grid } from './grid';

/** Rows of forest drawn below the map. They are only scenery. */
export const SCENERY_ROWS = 12;

/** Draw one terrain with joined-up edges, building each tile from four quarters. */
function terrain(scene: Phaser.Scene, grid: Grid, sheet: string, letters: string, depth: number) {
  const made: Phaser.GameObjects.Image[] = [];
  const has = (x: number, y: number) => letters.includes(grid.ground(x, y));
  for (let y = 0; y < grid.h + SCENERY_ROWS; y++) for (let x = 0; x < grid.w; x++) {
    if (!has(x, y)) continue;
    for (let q = 0; q < 4; q++) {
      const sx = q % 2 ? 1 : -1, sy = q > 1 ? 1 : -1;
      const side = has(x + sx, y), vert = has(x, y + sy), diag = has(x + sx, y + sy);
      const kind = side && vert ? (diag ? 0 : 4) : side ? 1 : vert ? 2 : 3;
      made.push(scene.add.image(x * TILE + (q % 2) * 8, y * TILE + (q > 1 ? 8 : 0), sheet, q * 5 + kind).setOrigin(0).setDepth(depth));
    }
  }
  return made;
}

export function drawGround(scene: Phaser.Scene, grid: Grid) {
  const indoors = !!grid.map.exits;
  const flowers: { tile: Phaser.GameObjects.Image; frame: number }[] = [];
  for (let y = 0; y < grid.h + (indoors ? 0 : SCENERY_ROWS); y++) for (let x = 0; x < grid.w; x++) {
    const c = grid.ground(x, y), px = x * TILE, py = y * TILE;
    if (indoors) {
      if (c === 'f') scene.add.image(px, py, `floor-${grid.map.room}`, (y % 2) * 2 + (x % 2)).setOrigin(0);
      else if (grid.ground(x, y - 1) !== 'w' || y === 0) scene.add.image(px, py, `wall-${grid.map.room}`).setOrigin(0);
      continue;
    }
    const h = (x * 73 + y * 151 + x * y * 7) % 23;
    const frame = c === 't' ? 0 : h === 3 ? 4 : h === 8 ? 5 : h % 4;
    const tile = scene.add.image(px, py, 'grass', frame).setOrigin(0);
    if (frame > 3) flowers.push({ tile, frame });
    if (c === 't') {
      scene.add.image(px, py - 4, 'tallgrass').setOrigin(0).setDepth(1);
      // the front blades cover the feet of anyone standing in this row
      scene.add.image(px, py + 3, 'tallgrass-front').setOrigin(0).setDepth(10 + py + TILE + 0.7);
    }
  }
  if (indoors) {
    const w = grid.w * TILE, h = grid.h * TILE;
    const g = scene.add.graphics().setDepth(1);
    g.fillStyle(0x6b4036).fillRect(-6, -6, w + 12, 6).fillRect(-6, 0, 6, h + 6).fillRect(w, 0, 6, h + 6).fillRect(0, h, w, 6);
    g.fillStyle(0xb57a4c).fillRect(-5, -5, w + 10, 2).fillRect(-5, -5, 2, h + 10).fillRect(w + 2, -3, 2, h + 8).fillRect(-3, h + 2, w + 6, 2);
    g.fillStyle(0x3a2430, 0.22).fillRect(0, 32, 3, h - 32).fillRect(0, 32, w, 3);
    for (const e of grid.map.exits ?? []) g.fillStyle(0xffe2a0).fillRect(e.x * TILE, h, TILE, 6);
    return;
  }
  for (const o of grid.objects) if (o.type === 'tree' && o.y === grid.h - 1) for (let n = 3; n <= SCENERY_ROWS + 3; n += 3) {
    const x = (o.x + 1) * TILE, y = (o.y + n + 1) * TILE;
    scene.add.image(x + 4, y - 3, 'tree-shadow').setDepth(1.5);
    scene.add.image(x, y, 'tree').setOrigin(0.5, 1).setDepth(10 + y);
  }
  terrain(scene, grid, 'path', '#c', 0.1);
  terrain(scene, grid, 'cobble', 'c', 0.2);
  const water = terrain(scene, grid, 'water', '~b', 0.3).map((img) => ({ img, frame: Number(img.frame.name) }));
  let t = 0, sway = false;
  scene.time.addEvent({ delay: 420, loop: true, callback: () => {
    t = (t + 1) % 3;
    if (t === 0) { sway = !sway; flowers.forEach(({ tile, frame }) => tile.setFrame(frame + (sway ? 2 : 0))); }
    water.forEach(({ img, frame }) => img.setFrame(frame + t * 20));
  } });
}
