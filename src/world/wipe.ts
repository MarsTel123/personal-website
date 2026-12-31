import Phaser from 'phaser';
import { TILE, view } from '../screen';

/** Retro screen wipe: a grid of dark squares sweeps across from the top-left corner. */
export function wipe(scene: Phaser.Scene, mode: 'close' | 'open', done: () => void) {
  const g = scene.add.graphics().setScrollFactor(0).setDepth(100000);
  const cols = Math.ceil(view.w / TILE), rows = Math.ceil(view.h / TILE), spread = cols + rows - 2;
  const draw = (t: number) => {
    g.clear().fillStyle(0x2a1c24);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const local = Phaser.Math.Clamp(t * 1.6 - ((x + y) / spread) * 0.6, 0, 1);
      const size = Math.round((mode === 'close' ? local : 1 - local) * TILE);
      if (size) g.fillRect(x * TILE + (TILE - size) / 2, y * TILE + (TILE - size) / 2, size, size);
    }
  };
  draw(0);
  scene.tweens.addCounter({
    from: 0, to: 1, duration: 650,
    onUpdate: (tw) => draw(tw.getValue() ?? 1),
    onComplete: () => { draw(1); if (mode === 'open') g.destroy(); done(); },
  });
}
