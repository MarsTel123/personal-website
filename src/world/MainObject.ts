import Phaser from 'phaser';
import { pages, ui } from '../content';
import { OBJECTS } from '../maps/objects';
import type { PlacedObject } from '../maps/types';
import { TILE } from '../screen';
import { isTouch } from '../ui/touch';
import { calm } from './ambience';
import type { Grid } from './grid';

type Hint = 'hidden' | 'go' | 'use';
const box = document.getElementById('hint')!;

/** Makes the object that opens a room's page stand out: glowing outline, bouncing arrow and a hint. */
export class MainObject {
  private shown: Hint | null = null;

  static find(scene: Phaser.Scene, grid: Grid) {
    const object = grid.objects.find((o) => o.action && 'panel' in o.action);
    box.hidden = true;
    return object && new MainObject(scene, object);
  }

  private constructor(scene: Phaser.Scene, readonly object: PlacedObject) {
    const spec = OBJECTS[object.type];
    const cx = (object.x + spec.w / 2) * TILE, base = (object.y + 1) * TILE, y = base + (spec.dy ?? 0);
    const glow = [[-2, 0], [2, 0], [0, -2], [0, 2], [-1, -1], [1, -1], [-1, 1], [1, 1]].map(([dx, dy]) =>
      scene.add.image(cx + dx, y + dy, spec.image).setOrigin(0.5, 1).setDepth(10 + base - 0.2)
        .setTint(0xffe36e).setTintMode(Phaser.TintModes.FILL));
    const top = Math.max(17, y - glow[0].height - 2);
    const arrow = scene.add.image(cx, top, 'marker').setOrigin(0.5, 1).setDepth(8000);
    if (calm) return;
    scene.tweens.add({ targets: glow, alpha: { from: 1, to: 0.25 }, duration: 650, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
    scene.tweens.add({ targets: arrow, y: top - 5, duration: 420, yoyo: true, repeat: -1, ease: 'Sine.out' });
  }

  hint(state: Hint) {
    if (state === this.shown) return;
    this.shown = state;
    box.hidden = state === 'hidden';
    box.classList.toggle('ready', state === 'use');
    const action = this.object.action!;
    const name = 'panel' in action ? pages[action.panel].title : '';
    box.textContent = state === 'use' ? (isTouch() ? ui.hintUseTouch : ui.hintUse).replace('{name}', name) : ui.hintGo;
  }
}
