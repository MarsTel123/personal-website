import { OBJECTS } from '../maps/objects';
import type { MapData, PlacedObject } from '../maps/types';

export interface Door { x: number; y: number; to: string }

/** The rules of a map without any graphics: what is placed, what blocks, what can be used. */
export class Grid {
  readonly w: number;
  readonly h: number;
  readonly objects: PlacedObject[];
  readonly doors: Door[];
  private blocked: boolean[];
  private owner = new Map<number, PlacedObject>();

  constructor(readonly map: MapData) {
    this.h = map.ground.length;
    this.w = map.ground[0].length;
    for (const [i, row] of [...map.ground, ...(map.props ?? [])].entries()) {
      if (row.length !== this.w) throw new Error(`Map "${map.id}": row ${i % this.h} is ${row.length} letters wide, expected ${this.w}`);
    }
    const houses = map.houses ?? [];
    this.doors = houses.map((o) => ({ x: o.x + 2, y: o.y, to: o.id }));
    this.objects = [
      ...map.objects,
      ...houses.map((o): PlacedObject => ({ type: `cottage-${o.roof}`, x: o.x, y: o.y })),
    ];
    map.props?.forEach((row, y) => [...row].forEach((c, x) => {
      if (c === '.') return;
      const type = map.legend?.[c];
      if (!type) throw new Error(`Map "${map.id}": letter "${c}" is not in the legend`);
      this.objects.push({ type, x, y });
    }));

    this.blocked = map.ground.flatMap((row) => [...row].map((c) => c === '~' || c === 'w'));
    for (const o of this.objects) {
      const spec = OBJECTS[o.type];
      if (spec.flat) continue;
      for (let y = o.y - spec.h + 1; y <= o.y; y++) for (let x = o.x; x < o.x + spec.w; x++) {
        if (!this.inside(x, y)) continue;
        this.blocked[y * this.w + x] = true;
        this.owner.set(y * this.w + x, o);
      }
    }
  }

  inside(x: number, y: number) { return x >= 0 && y >= 0 && x < this.w && y < this.h; }
  solid(x: number, y: number) { return !this.inside(x, y) || this.blocked[y * this.w + x]; }
  objectAt(x: number, y: number) { return this.owner.get(y * this.w + x); }
  doorAt(x: number, y: number) { return this.doors.find((d) => d.x === x && d.y === y); }
  isExit(x: number, y: number) { return !!this.map.exits?.some((e) => e.x === x && e.y === y); }
  /** Ground letter; tiles beyond the edge repeat the edge. */
  ground(x: number, y: number) {
    return this.map.ground[Math.max(0, Math.min(this.h - 1, y))][Math.max(0, Math.min(this.w - 1, x))];
  }
}
