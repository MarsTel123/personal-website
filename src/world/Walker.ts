import Phaser from 'phaser';
import { TILE } from '../screen';
import type { Dir } from './input';

export const STEP_MS = 200;
export const RUN_MS = 110;
export const DELTA: Record<Dir, [number, number]> = { down: [0, 1], left: [-1, 0], right: [1, 0], up: [0, -1] };
const ROW: Record<Dir, number> = { down: 0, left: 1, right: 2, up: 3 };

/** A character that moves one whole tile at a time. */
export class Walker {
  readonly sprite: Phaser.GameObjects.Sprite;
  private shadow: Phaser.GameObjects.Image;
  private fromX: number;
  private fromY: number;
  private progress = 1;
  private stepMs = STEP_MS;
  private foot = 0;

  constructor(scene: Phaser.Scene, key: string, public x: number, public y: number, public facing: Dir) {
    this.fromX = x;
    this.fromY = y;
    this.shadow = scene.add.image(0, 0, 'shadow').setDepth(2);
    this.sprite = scene.add.sprite(0, 0, key).setOrigin(0.5, 1);
    this.draw();
  }

  get moving() { return this.progress < 1; }

  face(dir: Dir) { this.facing = dir; this.draw(); }

  step(dir: Dir, ms: number) {
    this.facing = dir;
    this.fromX = this.x;
    this.fromY = this.y;
    this.x += DELTA[dir][0];
    this.y += DELTA[dir][1];
    this.progress = 0;
    this.stepMs = ms;
    this.foot ^= 1;
    this.draw();
  }

  /** Moves along. Returns the unused milliseconds, so held walking has no hitch between tiles. */
  advance(ms: number): number {
    const left = (1 - this.progress) * this.stepMs;
    this.progress = Math.min(1, this.progress + ms / this.stepMs);
    this.draw();
    return Math.max(0, ms - left);
  }

  /** Centre of the feet, in pixels. */
  get px() { return Math.round((this.fromX + (this.x - this.fromX) * this.progress) * TILE) + TILE / 2; }
  get py() { return Math.round((this.fromY + (this.y - this.fromY) * this.progress) * TILE) + TILE; }

  private draw() {
    const { px, py } = this;
    this.shadow.setPosition(px, py - 5);
    this.sprite.setPosition(px, py - 1).setDepth(10 + py + 0.5);
    const striding = this.progress < 0.6;
    this.sprite.setFrame(ROW[this.facing] * 3 + (striding ? 1 + this.foot : 0));
  }
}
