import type { MapData } from './types';

// House 2: tinkerer's workshop
export const house2: MapData = {
  id: 'house2',
  room: 'workshop',
  surround: '#27303a',
  ground: [
    'wwwwwwwwwwww',
    'wwwwwwwwwwww',
    'ffffffffffff',
    'ffffffffffff',
    'ffffffffffff',
    'ffffffffffff',
    'ffffffffffff',
    'ffffffffffff',
    'ffffffffffff',
  ],
  objects: [
    { type: 'window', x: 1, y: 1 },
    { type: 'rug-blue', x: 4, y: 7 },
    { type: 'mat', x: 5, y: 8 },
    { type: 'workbench', x: 0, y: 2, action: { text: 'workbench' } },
    { type: 'lamp', x: 3, y: 2 },
    { type: 'machine', x: 4, y: 3, action: { panel: 'house2' } },
    { type: 'toolshelf', x: 7, y: 2, action: { text: 'toolshelf' } },
    { type: 'fireplace', x: 9, y: 2, action: { text: 'fireplace' } },
    { type: 'plant', x: 11, y: 2 },
    { type: 'crate', x: 10, y: 8, action: { text: 'crate' } },
    { type: 'plant', x: 0, y: 8 },
  ],
  exits: [{ x: 5, y: 8 }, { x: 6, y: 8 }],
  start: { x: 5, y: 8 },
};
