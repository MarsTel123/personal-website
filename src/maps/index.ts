import { pages } from '../content';
import { house1 } from './house1';
import { house2 } from './house2';
import { house3 } from './house3';
import { house4 } from './house4';
import { house5 } from './house5';
import type { MapData } from './types';
import { village } from './village';

export const maps: Record<string, MapData> = Object.fromEntries(
  [village, house1, house2, house3, house4, house5].map((m) => [m.id, m]),
);

for (const { id } of village.houses ?? []) {
  if (!maps[id]) throw new Error(`House "${id}" has no interior: add its map to src/maps/index.ts`);
  if (!pages[id]) throw new Error(`House "${id}" has no page: add it to \`pages\` in src/content.ts`);
}
