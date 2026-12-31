import Phaser from 'phaser';
import { maps } from '../maps';
import { onResize, TILE, view } from '../screen';
import { pages, texts } from '../content';
import { dialogue } from '../ui/dialogue';
import { minimap } from '../ui/minimap';
import { isTouch } from '../ui/touch';
import { panel } from '../ui/panel';
import { startAmbience } from './ambience';
import type { Link } from '../links';
import { drawObjects } from './drawObjects';
import { drawGround, SCENERY_ROWS } from './ground';
import { MainObject } from './MainObject';
import { wipe } from './wipe';
import { Grid } from './grid';
import { input, type Dir } from './input';
import { Villagers } from './Villagers';
import { DELTA, RUN_MS, STEP_MS, Walker } from './Walker';

const TURN_MS = 90; // hold longer than this after turning and the player starts walking
const FADE_MS = 260;

export interface Arrival { map: string; x: number; y: number; facing: Dir; wipe?: boolean; open?: Link }

export class World extends Phaser.Scene {
  grid!: Grid;
  player!: Walker;
  villagers!: Villagers;
  private main?: MainObject;
  private arrival!: Arrival;
  private leaving = false;
  private turnUntil = 0;

  constructor() { super('world'); }
  init(arrival: Arrival) { this.arrival = arrival; this.leaving = false; this.turnUntil = 0; }

  create() {
    const { map, x, y, facing } = this.arrival;
    this.grid = new Grid(maps[map]);
    document.body.style.background = this.grid.map.surround;
    this.cameras.main.setBackgroundColor(this.grid.map.surround);
    drawGround(this, this.grid);
    drawObjects(this, this.grid);
    startAmbience(this, this.grid);
    this.main = MainObject.find(this, this.grid);
    this.player = new Walker(this, 'player', x, y, facing);
    this.villagers = new Villagers(this, this.grid, this.player);
    if (this.grid.map.exits) minimap.hide();
    else minimap.show(this.grid);
    this.moveCamera();
    if (this.arrival.wipe) {
      this.leaving = true; // hold still until the wipe has finished
      wipe(this, 'open', () => { this.leaving = false; });
    } else this.cameras.main.fadeIn(FADE_MS, 0, 0, 0);
    onResize(this, () => this.moveCamera());
    input.takeTap();
    input.onInteract = () => this.interact();
    if (this.arrival.open) panel.showLink(this.arrival.open);
  }

  /** What the player would use by pressing the interact key. */
  private get target() {
    const [dx, dy] = DELTA[this.player.facing];
    return this.grid.objectAt(this.player.x + dx, this.player.y + dy);
  }

  update(now: number, delta: number) {
    this.move(now, delta);
    this.main?.hint(this.frozen ? 'hidden' : !this.player.moving && this.target === this.main.object ? 'use' : 'go');
  }

  private move(_now: number, delta: number) {
    let ms = Math.min(delta, 100);
    this.villagers.update(ms, this.frozen);
    if (this.player.moving) {
      ms = this.player.advance(ms);
      if (!this.player.moving) this.arrived();
      this.moveCamera();
      // carry on without a pause while a direction is held
      if (!this.player.moving && !this.frozen && input.heldDir) this.tryStep(input.heldDir, ms);
      return;
    }
    const tap = input.takeTap();
    if (this.frozen) return;
    const dir = input.heldDir ?? tap;
    if (!dir) return;
    if (dir !== this.player.facing) {
      this.player.face(dir);
      this.turnUntil = this.time.now + TURN_MS;
    } else if (tap === dir || this.time.now >= this.turnUntil) this.tryStep(dir, 0); // a fresh press never waits
  }

  get frozen() { return this.leaving || dialogue.open || panel.open; }

  private tryStep(dir: Dir, carry: number) {
    const p = this.player, x = p.x + DELTA[dir][0], y = p.y + DELTA[dir][1];
    p.face(dir);
    if (dir === 'down' && this.grid.isExit(p.x, p.y)) return this.leaveHouse();
    const door = dir === 'up' ? this.grid.doorAt(x, y) : undefined;
    if ((!door && this.grid.solid(x, y)) || this.villagers.at(x, y)) return;
    input.takeTap();
    p.step(dir, input.running ? RUN_MS : STEP_MS);
    if (carry) { p.advance(carry); this.moveCamera(); }
  }

  private arrived() {
    const door = this.grid.doorAt(this.player.x, this.player.y);
    if (door) this.go({ map: door.to, ...maps[door.to].start, facing: 'up' });
  }

  private leaveHouse() {
    const home = maps.village.houses?.find((h) => h.id === this.grid.map.id);
    if (home) this.go({ map: 'village', x: home.x + 2, y: home.y + 1, facing: 'down' });
  }

  private go(to: Arrival) {
    if (this.leaving) return;
    this.leaving = true;
    this.cameras.main.fadeOut(FADE_MS, 0, 0, 0);
    this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => this.scene.restart(to));
  }

  private interact() {
    if (dialogue.open) return dialogue.advance();
    if (this.frozen || this.player.moving) return;
    const [dx, dy] = DELTA[this.player.facing];
    const villager = this.villagers.at(this.player.x + dx, this.player.y + dy);
    if (villager) return this.villagers.greet(villager);
    const action = this.target?.action;
    if (!action) return;
    if ('panel' in action) panel.show(pages[action.panel]);
    else dialogue.show(texts[action.text]);
  }

  private moveCamera() {
    minimap.move(this.player.px, this.player.py);
    const place = (at: number, seen: number, size: number) =>
      size <= seen ? Math.round((size - seen) / 2) : Phaser.Math.Clamp(Math.round(at - seen / 2), 0, size - seen);
    // on upright phones, scroll past the edge so the D-pad never covers the player
    const extra = !this.grid.map.exits && isTouch() && view.h > view.w ? SCENERY_ROWS * TILE : 0;
    this.cameras.main.setScroll(
      place(this.player.px, view.w, this.grid.w * TILE),
      place(this.player.py - 8, view.h, this.grid.h * TILE + extra),
    );
  }
}
