import type { MapData } from './types';

// House 4: awards room, with music and art
export const house4: MapData = {
  id: 'house4',
  room: 'studio',
  surround: '#33263a',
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
    { type: 'window', x: 7, y: 1 },
    { type: 'rug-plum', x: 4, y: 6 },
    { type: 'mat', x: 5, y: 8 },
    { type: 'piano', x: 0, y: 2, action: { text: 'piano' } },
    { type: 'lamp', x: 3, y: 2 },
    { type: 'trophies', x: 5, y: 2, action: { panel: 'house4' } },
    { type: 'fireplace', x: 9, y: 2, action: { text: 'fireplace' } },
    { type: 'plant', x: 11, y: 2 },
    { type: 'guitar', x: 1, y: 6, action: { text: 'guitar' } },
    { type: 'paints', x: 9, y: 6, action: { text: 'paints' } },
    { type: 'plant', x: 11, y: 8 },
  ],
  exits: [{ x: 5, y: 8 }, { x: 6, y: 8 }],
  start: { x: 5, y: 8 },
};
