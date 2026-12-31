// Regenerates every image in src/assets and the icons in public/images. Run with: npm run art
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { characterSheet, LOOKS, shadow } from './characters.mjs';
import { cottage, cottageShadow, ROOFS } from './cottage.mjs';
import { ambient } from './ambient.mjs';
import { icons } from './icons.mjs';
import { font } from './font.mjs';
import { ROOMS, cobble, floor, grass, path, tallGrass, wall, water } from './ground.mjs';
import { tree, treeShadow } from './nature.mjs';
import { props } from './props.mjs';

const out = fileURLToPath(new URL('../../src/assets/', import.meta.url));
mkdirSync(out, { recursive: true });
const art = {
  grass: grass(), path: path(), cobble: cobble(), water: water(), font: font(),
  tallgrass: tallGrass(false), 'tallgrass-front': tallGrass(true), tree: tree(), 'tree-shadow': treeShadow(), shadow: shadow(),
  'cottage-shadow': cottageShadow(), ...props(), ...ambient(),
};
for (const [name, roof] of Object.entries(ROOFS)) art[`cottage-${name}`] = cottage(roof);
for (const [name, room] of Object.entries(ROOMS)) { art[`floor-${name}`] = floor(room); art[`wall-${name}`] = wall(room); }
for (const [name, look] of Object.entries(LOOKS)) art[name] = characterSheet(look);
for (const [name, c] of Object.entries(art)) c.save(`${out}${name}.png`);
const images = fileURLToPath(new URL('../../public/images/', import.meta.url));
for (const dir of ['awards', 'experience', 'projects']) mkdirSync(images + dir, { recursive: true });
for (const [name, c] of Object.entries(icons())) c.save(`${images}${name}.png`);
console.log(`Wrote ${Object.keys(art).length} images to src/assets`);
