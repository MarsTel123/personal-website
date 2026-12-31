// What each object looks like and how much floor it blocks.
export interface ObjectSpec {
  image: string;
  /** Tiles it blocks, measured from its bottom-left tile. */
  w: number;
  h: number;
  /** Nudge the picture down by this many pixels. */
  dy?: number;
  shadow?: 'box' | 'oval' | 'tree' | 'cottage';
  /** Lies on the floor: drawn under characters and never blocks. */
  flat?: boolean;
  /** Has a "-front" image that is drawn over characters standing on it. */
  front?: boolean;
  /** Has a "-2" image, swapped in and out every this many milliseconds. */
  frames?: number;
}

const cottage = (roof: string): ObjectSpec => ({ image: `cottage-${roof}`, w: 5, h: 5, dy: 3, shadow: 'cottage' });
const define = <K extends string>(o: Record<K, ObjectSpec>) => o;

export const OBJECTS = define({
  // outdoors
  'cottage-terracotta': cottage('terracotta'),
  'cottage-moss': cottage('moss'),
  'cottage-slate': cottage('slate'),
  'cottage-honey': cottage('honey'),
  'cottage-plum': cottage('plum'),
  tree: { image: 'tree', w: 2, h: 3, shadow: 'tree' },
  bush: { image: 'bush', w: 1, h: 1, shadow: 'oval' },
  fence: { image: 'fence', w: 1, h: 1, dy: -2 },
  vegetables: { image: 'vegetables', w: 1, h: 1 },
  flowerbed: { image: 'flowerbed', w: 1, h: 1, frames: 700 },
  lantern: { image: 'lantern', w: 1, h: 1, dy: -2, shadow: 'oval' },
  signpost: { image: 'signpost', w: 1, h: 1, dy: -2, shadow: 'oval' },
  well: { image: 'well', w: 2, h: 2, dy: -1, shadow: 'box' },
  bench: { image: 'bench', w: 2, h: 1, dy: -2, shadow: 'box' },
  bridge: { image: 'bridge', w: 4, h: 2, dy: 2, flat: true, front: true },
  // indoors
  window: { image: 'window', w: 2, h: 1, flat: true, dy: -9 },
  rug: { image: 'rug', w: 4, h: 3, flat: true, dy: -3 },
  'rug-blue': { image: 'rug-blue', w: 4, h: 3, flat: true, dy: -3 },
  'rug-green': { image: 'rug-green', w: 4, h: 3, flat: true, dy: -3 },
  'rug-plum': { image: 'rug-plum', w: 4, h: 3, flat: true, dy: -3 },
  'rug-mint': { image: 'rug-mint', w: 4, h: 3, flat: true, dy: -3 },
  mat: { image: 'mat', w: 2, h: 1, flat: true, dy: -1 },
  bed: { image: 'bed', w: 2, h: 2, dy: -1, shadow: 'box' },
  desk: { image: 'desk', w: 3, h: 1, dy: -1, shadow: 'box' },
  fireplace: { image: 'fireplace', w: 2, h: 1, dy: -2, frames: 260, shadow: 'box' },
  chest: { image: 'chest', w: 2, h: 1, dy: -2, shadow: 'box' },
  machine: { image: 'machine', w: 3, h: 2, dy: -1, shadow: 'box' },
  workbench: { image: 'workbench', w: 3, h: 1, dy: -1, shadow: 'box' },
  toolshelf: { image: 'toolshelf', w: 2, h: 1, dy: -2, shadow: 'box' },
  crate: { image: 'crate', w: 2, h: 1, dy: -1, shadow: 'box' },
  bookshelf: { image: 'bookshelf', w: 2, h: 1, dy: -2, shadow: 'box' },
  bookstand: { image: 'bookstand', w: 1, h: 1, dy: -2, shadow: 'oval' },
  armchair: { image: 'armchair', w: 2, h: 1, dy: -1, shadow: 'box' },
  bookpile: { image: 'bookpile', w: 1, h: 1, dy: -2, shadow: 'oval' },
  trophies: { image: 'trophies', w: 2, h: 1, dy: -2, shadow: 'box' },
  easel: { image: 'easel', w: 2, h: 1, dy: -1, shadow: 'box' },
  piano: { image: 'piano', w: 3, h: 1, dy: -2, shadow: 'box' },
  guitar: { image: 'guitar', w: 1, h: 1, dy: -2, shadow: 'oval' },
  paints: { image: 'paints', w: 2, h: 1, dy: -1, shadow: 'box' },
  counter: { image: 'counter', w: 4, h: 1, dy: -1, shadow: 'box' },
  pigeonholes: { image: 'pigeonholes', w: 3, h: 1, dy: -2, shadow: 'box' },
  parcels: { image: 'parcels', w: 2, h: 1, dy: -1, shadow: 'box' },
  mailbag: { image: 'mailbag', w: 1, h: 1, dy: -2, shadow: 'oval' },
  plant: { image: 'plant', w: 1, h: 1, dy: -2, shadow: 'oval' },
  lamp: { image: 'lamp', w: 1, h: 1, dy: -2, shadow: 'oval' },
});
export type ObjectType = keyof typeof OBJECTS;
