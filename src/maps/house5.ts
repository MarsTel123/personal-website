import type { MapData } from './types';

// House 5: village post office
export const house5: MapData = {
  id: 'house5',
  room: 'post',
  surround: '#33262a',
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
    { type: 'window', x: 6, y: 1 },
    { type: 'rug-mint', x: 4, y: 7 },
    { type: 'mat', x: 5, y: 8 },
    { type: 'lamp', x: 0, y: 2 },
    { type: 'pigeonholes', x: 2, y: 2, action: { text: 'pigeonholes' } },
    { type: 'fireplace', x: 9, y: 2, action: { text: 'fireplace' } },
    { type: 'plant', x: 11, y: 2 },
    { type: 'counter', x: 4, y: 4, action: { panel: 'house5' } },
    { type: 'parcels', x: 0, y: 6, action: { text: 'parcels' } },
    { type: 'mailbag', x: 10, y: 6, action: { text: 'mailbag' } },
    { type: 'plant', x: 11, y: 8 },
  ],
  exits: [{ x: 5, y: 8 }, { x: 6, y: 8 }],
  start: { x: 5, y: 8 },
};
