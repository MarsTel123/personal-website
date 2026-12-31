import { houseNames, ui } from '../content';
import { TILE } from '../screen';
import type { Grid } from '../world/grid';
import { input } from '../world/input';

const GROUND: Record<string, string> = {
  '.': '#a5c15d', t: '#7fa04c', '#': '#e4c48c', c: '#d3c2a2', '~': '#62aeb4', b: '#b57a4c',
};
const ROOF = { terracotta: '#c25c46', slate: '#5c7799', moss: '#4d6b45', plum: '#8c5c82', honey: '#e0a63c' };

/** Village map in the corner. Click it or press M to fold it away. */
class Minimap {
  private root = document.getElementById('minimap') as HTMLButtonElement;
  private you = document.createElement('i');
  private grid?: Grid;

  constructor() {
    this.root.setAttribute('aria-label', ui.map);
    this.root.dataset.label = ui.map;
    this.root.addEventListener('click', () => { this.toggle(); this.root.blur(); });
    window.addEventListener('keydown', (e) => {
      if (e.code === 'KeyM' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && !this.root.hidden && !input.panelOpen) this.toggle();
    });
  }

  /** Drawn from the map file, so it follows any change to the village. */
  show(grid: Grid) {
    this.grid = grid;
    const canvas = document.createElement('canvas');
    canvas.width = grid.w;
    canvas.height = grid.h;
    const g = canvas.getContext('2d')!;
    for (let y = 0; y < grid.h; y++) for (let x = 0; x < grid.w; x++) {
      const type = grid.objectAt(x, y)?.type;
      g.fillStyle = type === 'tree' || type === 'bush' ? '#4f8246' : GROUND[grid.ground(x, y)] ?? GROUND['.'];
      g.fillRect(x, y, 1, 1);
    }
    const names = (grid.map.houses ?? []).map((h) => {
      g.fillStyle = ROOF[h.roof];
      g.fillRect(h.x, h.y - 4, 5, 4);
      g.fillStyle = '#f3e0ba';
      g.fillRect(h.x, h.y, 5, 1);
      g.fillStyle = '#6b4036';
      g.fillRect(h.x + 2, h.y, 1, 1);
      const label = document.createElement('span');
      label.textContent = (houseNames as Record<string, string>)[h.id] ?? '';
      label.style.left = `${((h.x + 2.5) / grid.w) * 100}%`;
      label.style.top = `${((h.y - 2) / grid.h) * 100}%`;
      return label;
    });
    this.root.replaceChildren(canvas, ...names, this.you);
    this.root.hidden = false;
  }

  hide() { this.root.hidden = true; }

  /** Player's feet, in game pixels. */
  move(px: number, py: number) {
    if (this.root.hidden || !this.grid) return;
    this.you.style.left = `${(px / (this.grid.w * TILE)) * 100}%`;
    this.you.style.top = `${((py - TILE / 2) / (this.grid.h * TILE)) * 100}%`;
  }

  private toggle() {
    const folded = this.root.classList.toggle('folded');
    this.root.setAttribute('aria-expanded', String(!folded));
  }
}

export const minimap = new Minimap();
