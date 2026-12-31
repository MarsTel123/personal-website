import Phaser from 'phaser';
import type { Villager } from '../maps/types';
import type { Grid } from './grid';
import type { Dir } from './input';
import { DELTA, Walker } from './Walker';

const STROLL_MS = 340;
const OPPOSITE: Record<Dir, Dir> = { up: 'down', down: 'up', left: 'right', right: 'left' };

interface Person { walker: Walker; info: Villager; wait: number }

/** Neighbours. They don't speak; greeted, they just turn to look at the player. */
export class Villagers {
  private people: Person[];

  constructor(scene: Phaser.Scene, readonly grid: Grid, private player?: Walker) {
    this.people = (grid.map.villagers ?? []).map((info) => ({
      info, wait: 1500, walker: new Walker(scene, info.look, info.x, info.y, info.facing),
    }));
  }

  at(x: number, y: number) { return this.people.find(({ walker: w }) => w.x === x && w.y === y); }

  greet(p: Person) {
    if (p.walker.moving) return;
    p.walker.face(OPPOSITE[this.player!.facing]);
    p.wait = 2500;
  }

  update(ms: number, paused: boolean) {
    for (const p of this.people) {
      const { walker, info } = p;
      if (walker.moving) { walker.advance(ms); continue; }
      if (paused || !info.wander || (p.wait -= ms) > 0) continue;
      p.wait = 700 + Math.random() * 1800;
      const dir = Phaser.Math.RND.pick(['up', 'down', 'left', 'right'] as Dir[]);
      const x = walker.x + DELTA[dir][0], y = walker.y + DELTA[dir][1], box = info.wander;
      const free = x >= box.x1 && x <= box.x2 && y >= box.y1 && y <= box.y2
        && !this.grid.solid(x, y) && !this.at(x, y) && !(this.player?.x === x && this.player.y === y);
      if (free) walker.step(dir, STROLL_MS);
      else walker.face(dir);
    }
  }
}
