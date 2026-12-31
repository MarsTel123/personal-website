import { title, ui } from '../content';
import { input } from '../world/input';
import { isTouch } from './touch';

const button = (label: string, onclick: () => void) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = label;
  b.onclick = (e) => { e.stopPropagation(); onclick(); };
  return b;
};

/** "Press Enter", then Start / Controls. */
class TitleMenu {
  private root = document.getElementById('title')!;
  private view: 'closed' | 'press' | 'menu' | 'controls' = 'closed';
  private subtitle = document.getElementById('subtitle')!;
  private start = () => {};

  constructor() {
    window.addEventListener('keydown', (e) => this.key(e));
    // The whole screen is the start button. Listen on #stage, not window: iPhones
    // don't report taps on plain text or pictures to the window.
    document.getElementById('stage')!.addEventListener('click', () => { if (this.view === 'press') this.menu(); });
  }

  show(start: () => void) {
    this.start = start;
    input.panelOpen = true; // keys belong to the menu for now
    const p = document.createElement('p');
    p.className = 'press';
    p.textContent = isTouch() ? title.startTouch : title.start;
    this.root.replaceChildren(p);
    this.root.hidden = false;
    this.subtitle.textContent = title.subtitle;
    this.subtitle.hidden = !title.subtitle;
    this.view = 'press';
  }

  private menu(focus = 0) {
    this.view = 'menu';
    const items = [button(ui.menuStart, () => this.close()), button(ui.menuControls, () => this.controls())];
    const nav = document.createElement('nav');
    nav.append(...items);
    this.root.replaceChildren(nav);
    items[focus].focus({ preventScroll: true });
  }

  private controls() {
    this.view = 'controls';
    const list = document.createElement('dl');
    for (const [name, keys] of isTouch() ? ui.controlsTouch : ui.controls) {
      const dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = name;
      dd.textContent = keys;
      list.append(dt, dd);
    }
    const back = button(ui.back, () => this.menu(1));
    this.root.replaceChildren(list, back);
    back.focus({ preventScroll: true });
  }

  private close() {
    this.view = 'closed';
    this.root.hidden = this.subtitle.hidden = true;
    this.root.replaceChildren();
    input.panelOpen = false;
    input.clear();
    this.start();
  }

  private key(e: KeyboardEvent) {
    if (this.view === 'closed' || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if (this.view === 'press') {
      if (!['Enter', 'NumpadEnter', 'Space', 'KeyE'].includes(e.code)) return;
      e.preventDefault(); // or the same press would also click "Start"
      return this.menu();
    }
    if (e.code === 'Escape' && this.view === 'controls') return this.menu(1);
    const items = [...this.root.querySelectorAll('button')];
    const at = items.indexOf(document.activeElement as HTMLButtonElement);
    if (e.code === 'KeyE') { e.preventDefault(); items[at]?.click(); }
    const move = ['ArrowDown', 'KeyS'].includes(e.code) ? 1 : ['ArrowUp', 'KeyW'].includes(e.code) ? -1 : 0;
    if (move) { e.preventDefault(); items[at < 0 ? 0 : (at + move + items.length) % items.length].focus(); }
  }
}

export const titleMenu = new TitleMenu();
