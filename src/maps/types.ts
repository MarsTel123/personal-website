import type { Dir } from '../world/input';
import type { ObjectType } from './objects';

export const ROOM_STYLES = ['bedroom', 'workshop', 'library', 'studio', 'post'] as const;
export type RoomStyle = (typeof ROOM_STYLES)[number];

export type Action =
  | { panel: string } // a key of `pages` in content.ts
  | { text: string }; // a key of `texts` in content.ts

export interface PlacedObject {
  type: ObjectType;
  /** Bottom-left tile of the object. */
  x: number;
  y: number;
  action?: Action;
}

export interface House {
  id: string; // also the id of the interior map and of its page
  roof: 'terracotta' | 'moss' | 'slate' | 'honey' | 'plum';
  /** Bottom-left tile. A house is 5 tiles wide and its door is in the middle. */
  x: number;
  y: number;
}

export interface Villager {
  look: 'gardener' | 'neighbour' | 'youngster';
  x: number;
  y: number;
  facing: Dir;
  /** Strolls inside this box, in tiles. Leave out to stand still. */
  wander?: { x1: number; y1: number; x2: number; y2: number };
}

export interface MapData {
  id: string;
  /** Colour around the map and around the game. */
  surround: string;
  /**
   * One letter per tile.
   * Outdoors: . grass   # dirt path   c cobblestone   ~ water   b water under a bridge   t tall grass
   * Indoors:  w wall (always two rows)   f floor
   */
  ground: string[];
  /** Optional second layer for small, repeated objects. Letters are listed in `legend`. */
  props?: string[];
  legend?: Record<string, ObjectType>;
  objects: PlacedObject[];
  houses?: House[];
  villagers?: Villager[];
  /** Indoors only: floor and wallpaper. */
  room?: RoomStyle;
  /** Indoors only: tiles where walking down leaves the house. */
  exits?: { x: number; y: number }[];
  start: { x: number; y: number };
}
