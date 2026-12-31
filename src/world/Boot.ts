import Phaser from 'phaser';
import { OBJECTS, type ObjectSpec } from '../maps/objects';
import { ROOM_STYLES } from '../maps/types';
import { maps } from '../maps';
import { linkedPage } from '../links';
import type { Arrival } from './World';

// Vite lists the image files itself, so the game can never ask for a file that isn't there
// and a changed picture always gets a new address (no stale copies in the browser).
const FILES = import.meta.glob<string>('../assets/*.png', { eager: true, query: '?url', import: 'default' });
const urlOf = (key: string) => {
  const url = FILES[`../assets/${key}.png`];
  if (!url) throw new Error(`No picture called "${key}" in src/assets. Run: npm run art`);
  return url;
};
const TRIES = 4;

/** Loads every image, filling the loading bar. Failed images are tried again. */
export class Boot extends Phaser.Scene {
  private sheets: Record<string, Phaser.Types.Loader.FileTypes.ImageFrameConfig> = {};
  private images: string[] = [];

  constructor() { super('boot'); }
  preload() {
    const bar = document.getElementById('loading')!;
    this.load.on('progress', (p: number) => {
      bar.style.setProperty('--done', String(p));
      bar.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    });
    const sheet = (k: string, s: number) => { this.sheets[k] = { frameWidth: s, frameHeight: s }; };
    sheet('grass', 16);
    for (const r of ROOM_STYLES) sheet(`floor-${r}`, 16);
    for (const k of ['path', 'cobble', 'water']) sheet(k, 8);
    for (const k of ['player', 'gardener', 'neighbour', 'youngster']) sheet(k, 32);
    this.sheets['font'] = { frameWidth: 6, frameHeight: 7 };
    this.sheets['logo'] = { frameWidth: 21, frameHeight: 28 };
    this.sheets['butterfly'] = { frameWidth: 8, frameHeight: 7 };
    this.sheets['leaf'] = { frameWidth: 5, frameHeight: 5 };
    this.sheets['sparkle'] = { frameWidth: 5, frameHeight: 5 };
    const images = new Set(['marker', 'puff', 'cloud', 'shadow', 'tree-shadow', 'cottage-shadow', 'tallgrass', 'tallgrass-front', ...ROOM_STYLES.map((r) => `wall-${r}`)]);
    for (const o of Object.values(OBJECTS) as ObjectSpec[]) {
      images.add(o.image);
      if (o.frames) images.add(`${o.image}-2`);
      if (o.front) images.add(`${o.image}-front`);
    }
    this.images = [...images];
    this.request();
  }
  /** Ask for everything that isn't loaded yet. Returns how many that is. */
  private request() {
    const absent = (k: string) => !this.textures.exists(k);
    const sheets = Object.keys(this.sheets).filter(absent), images = this.images.filter(absent);
    sheets.forEach((k) => this.load.spritesheet(k, urlOf(k), this.sheets[k]));
    images.forEach((k) => this.load.image(k, urlOf(k)));
    return sheets.length + images.length;
  }

  create() { this.finish(1); }

  private finish(tries: number) {
    if (tries < TRIES && this.request()) {
      this.load.once('complete', () => this.time.delayedCall(300 * tries, () => this.finish(tries + 1)));
      this.load.start();
      return;
    }
    document.getElementById('loading')!.hidden = true;
    const link = linkedPage();
    if (!link) return void this.scene.start('title');
    // a direct link to a page: skip the title and open it inside its house
    this.scene.start('world', { map: link.house, ...maps[link.house].start, facing: 'up', open: link } satisfies Arrival);
  }
}
