import type { MapData } from './types';

// House 1: snug bedroom
export const house1: MapData = {
  id: 'house1',
  room: 'bedroom',
  surround: '#33262e',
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
    { type: 'rug', x: 4, y: 6 },
    { type: 'mat', x: 5, y: 8 },
    { type: 'bed', x: 1, y: 3, action: { text: 'bed' } },
    { type: 'lamp', x: 3, y: 2 },
    { type: 'desk', x: 4, y: 2, action: { panel: 'house1' } },
    { type: 'fireplace', x: 9, y: 2, action: { text: 'fireplace' } },
    { type: 'plant', x: 0, y: 8 },
    { type: 'plant', x: 11, y: 2 },
    { type: 'chest', x: 10, y: 8, action: { text: 'chest' } },
  ],
  exits: [{ x: 5, y: 8 }, { x: 6, y: 8 }],
  start: { x: 5, y: 8 },
};
