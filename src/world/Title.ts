import Phaser from 'phaser';
import { title } from '../content';
import { maps } from '../maps';
import { onResize, TILE, view } from '../screen';
import { titleMenu } from '../ui/titleMenu';
import { calm, startAmbience } from './ambience';
import { drawGround } from './ground';
import { drawObjects } from './drawObjects';
import { Grid } from './grid';
import { Villagers } from './Villagers';
import { wipe } from './wipe';
import type { Arrival } from './World';

// Same order as LETTERS in scripts/art/font.mjs
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&-'.! ";

/** The village at golden hour, with the logo in front and the menu on top. */
export class Title extends Phaser.Scene {
  private villagers!: Villagers;
  private clock = 0;
  private letters: Phaser.GameObjects.Image[] = [];

  constructor() { super('title'); }

  create() {
    const grid = new Grid(maps.village);
    document.body.style.background = grid.map.surround;
    drawGround(this, grid);
    drawObjects(this, grid);
    startAmbience(this, grid);
    this.villagers = new Villagers(this, grid);
    this.clock = 0;
    this.pan(grid);

    // golden hour: warm light everywhere, strongest at the top
    const light = this.add.graphics().setScrollFactor(0).setDepth(9000);
    light.fillStyle(0xff9a4a, 0.2).fillRect(0, 0, 600, 600);
    for (let i = 0; i < 8; i++) light.fillStyle(0xffd98a, 0.07).fillRect(0, 0, 600, (8 - i) * 12);

    [[20, 8, 26000], [150, 40, 34000], [230, -4, 30000]].forEach(([x, y, ms]) => {
      const c = this.add.image(x, y, 'cloud').setOrigin(0).setScrollFactor(0).setDepth(9001).setAlpha(0.8);
      if (calm) return;
      const drift = (from: number) => this.tweens.add({
        targets: c, x: { from, to: view.w + 10 }, duration: (ms * (view.w + 10 - from)) / 356, onComplete: () => drift(-90),
      });
      drift(x);
    });
    this.logo();
    onResize(this, () => this.logo());

    titleMenu.show(() => wipe(this, 'close', () => {
      this.scene.start('world', { map: 'village', ...maps.village.start, facing: 'up', wipe: true } satisfies Arrival);
    }));
  }

  update(_now: number, delta: number) {
    this.villagers.update(Math.min(delta, 100), false);
    if (!calm) this.clock += delta;
    this.pan(this.villagers.grid);
  }

  /** A slow drift around the village. */
  private pan(grid: Grid) {
    const mx = (grid.w * TILE - view.w) / 2, my = (grid.h * TILE - view.h) / 2, t = this.clock / 14000;
    this.cameras.main.setScroll(Math.round(mx - Math.cos(t) * mx * 0.8), Math.round(my - Math.cos(t * 0.7) * my * 0.75));
  }

  private logo() {
    this.letters.forEach((l) => l.destroy());
    this.letters = [];
    const perLine = Math.floor((view.w - 6) / 18);
    const lines: string[] = [];
    for (const word of title.name.toUpperCase().split(' ')) {
      const last = lines[lines.length - 1];
      if (last && last.length + word.length < perLine) lines[lines.length - 1] = `${last} ${word}`;
      else lines.push(word);
    }
    const top = Math.round(view.h / 6);
    document.documentElement.style.setProperty('--under-logo', String(top + lines.length * 32 + 2));
    lines.forEach((line, row) => [...line].forEach((ch, i) => {
      const frame = LETTERS.indexOf(ch);
      if (frame < 0 || ch === ' ') return;
      const x = Math.round(view.w / 2 - (line.length * 18 + 3) / 2) + i * 18, y = top + row * 32;
      this.letters.push(this.add.image(x, y, 'logo', frame).setOrigin(0).setScrollFactor(0).setDepth(9002));
    }));
  }
}
