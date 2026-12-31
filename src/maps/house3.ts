import type { MapData } from './types';

// House 3: small library
export const house3: MapData = {
  id: 'house3',
  room: 'library',
  surround: '#2b2a26',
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
    { type: 'window', x: 5, y: 1 },
    { type: 'rug-green', x: 4, y: 6 },
    { type: 'mat', x: 5, y: 8 },
    { type: 'bookshelf', x: 0, y: 2, action: { text: 'bookshelf' } },
    { type: 'bookshelf', x: 2, y: 2, action: { text: 'bookshelf' } },
    { type: 'bookshelf', x: 7, y: 2, action: { text: 'bookshelf' } },
    { type: 'lamp', x: 4, y: 2 },
    { type: 'fireplace', x: 9, y: 2, action: { text: 'fireplace' } },
    { type: 'plant', x: 11, y: 2 },
    { type: 'bookstand', x: 5, y: 4, action: { panel: 'house3' } },
    { type: 'bookpile', x: 1, y: 5, action: { text: 'bookpile' } },
    { type: 'armchair', x: 9, y: 6, action: { text: 'armchair' } },
    { type: 'plant', x: 0, y: 8 },
    { type: 'lamp', x: 11, y: 6 },
  ],
  exits: [{ x: 5, y: 8 }, { x: 6, y: 8 }],
  start: { x: 5, y: 8 },
};
