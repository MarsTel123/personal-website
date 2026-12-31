import { input, type Dir } from '../world/input';

let touch = matchMedia('(hover: none) and (pointer: coarse)').matches;
export const isTouch = () => touch;

/** On-screen D-pad and A button, shown on touch devices or after the first touch. */
export function setUpTouch() {
  const root = document.getElementById('touch')!;
  const pad = document.getElementById('dpad')!;
  const a = document.getElementById('a-button')!;
  const reveal = () => {
    touch = true;
    root.hidden = false;
    document.body.classList.add('touch');
    window.dispatchEvent(new Event('resize'));
  };
  if (touch) reveal();
  else window.addEventListener('pointerdown', function first(e) {
    if (e.pointerType !== 'touch') return;
    window.removeEventListener('pointerdown', first);
    reveal();
  });

  let finger: number | null = null;
  let current: Dir | null = null;
  const steer = (e: PointerEvent) => {
    const r = pad.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
    if (Math.hypot(x, y) < r.width * 0.1) return; // dead centre keeps the last direction
    const dir: Dir = Math.abs(x) > Math.abs(y) ? (x < 0 ? 'left' : 'right') : y < 0 ? 'up' : 'down';
    if (dir === current) return;
    current = dir;
    pad.dataset.dir = dir;
    input.press('dpad', dir);
  };
  const stop = (e: PointerEvent) => {
    if (e.pointerId !== finger) return;
    finger = current = null;
    delete pad.dataset.dir;
    input.release('dpad');
  };
  pad.addEventListener('pointerdown', (e) => {
    if (finger !== null || input.panelOpen) return;
    finger = e.pointerId;
    pad.setPointerCapture(finger);
    steer(e);
  });
  pad.addEventListener('pointermove', (e) => { if (e.pointerId === finger) steer(e); });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) pad.addEventListener(type, stop);

  a.addEventListener('pointerdown', (e) => {
    e.preventDefault(); // keep focus where it is
    if (!input.panelOpen) input.onInteract();
  });
  // or the same tap would also press whatever just opened under the finger
  a.addEventListener('touchend', (e) => e.preventDefault());
  root.addEventListener('contextmenu', (e) => e.preventDefault()); // long presses are for walking
}
