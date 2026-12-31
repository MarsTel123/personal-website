import type Phaser from 'phaser';

export const TILE = 16;
// The view always shows at least MIN and never more than the village itself.
const MIN_W = 256, MIN_H = 192, MAX_W = 512, MAX_H = 448;

/** Size of the visible area in game pixels. Follows the shape of the browser window. */
export const view = { w: MIN_W, h: MIN_H };

/**
 * Pick the scale where one game pixel covers a whole number of physical screen
 * pixels, then show as much of the world as it takes to fill the window.
 */
function measure() {
  const dpr = window.devicePixelRatio || 1, w = innerWidth * dpr, h = innerHeight * dpr;
  const k = Math.max(1, Math.floor(Math.min(w / MIN_W, h / MIN_H)), Math.ceil(w / MAX_W), Math.ceil(h / MAX_H));
  view.w = Math.ceil(w / k);
  view.h = Math.ceil(h / k);
  return k / dpr;
}
measure();

export function fitCanvas(game: Phaser.Game): void {
  const fit = () => {
    const px = measure();
    document.documentElement.style.setProperty('--px', `${px}px`);
    game.scale.resize(view.w, view.h); // scenes listen for this and re-frame themselves
    game.canvas.style.width = `${view.w * px}px`;
    game.canvas.style.height = `${view.h * px}px`;
  };
  window.addEventListener('resize', fit);
  fit();
}

/** Run `fn` whenever the window changes shape, for as long as the scene is showing. */
export function onResize(scene: Phaser.Scene, fn: () => void) {
  scene.scale.on('resize', fn);
  scene.events.once('shutdown', () => scene.scale.off('resize', fn));
}
