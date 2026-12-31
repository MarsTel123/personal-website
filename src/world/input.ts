export type Dir = 'down' | 'left' | 'right' | 'up';

const MOVE: Record<string, Dir> = {
  KeyW: 'up', KeyA: 'left', KeyS: 'down', KeyD: 'right',
  ArrowUp: 'up', ArrowLeft: 'left', ArrowDown: 'down', ArrowRight: 'right',
};
const INTERACT = new Set(['KeyE', 'Space', 'Enter', 'NumpadEnter']);

/** Keyboard state. The newest held direction wins, so rolling between keys feels right. */
class Input {
  private held: { code: string; dir: Dir }[] = []; // oldest first
  private tapped: Dir | null = null;
  running = false;
  /** When true, keys belong to the open web panel and the game ignores them. */
  panelOpen = false;
  onInteract: () => void = () => {};

  constructor() {
    window.addEventListener('keydown', (e) => {
      this.running = e.shiftKey;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const isInteract = INTERACT.has(e.code);
      if (this.panelOpen) {
        // The key that opened the panel may still be down: don't let it press a button.
        const typing = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement;
        if (isInteract && e.repeat && !typing) e.preventDefault();
        return;
      }
      if (MOVE[e.code]) {
        e.preventDefault();
        if (!e.repeat) this.press(e.code, MOVE[e.code]);
      } else if (isInteract) {
        e.preventDefault();
        if (!e.repeat) this.onInteract();
      }
    });
    window.addEventListener('keyup', (e) => {
      this.running = e.shiftKey;
      this.release(e.code);
      if (e.key === 'Meta') this.clear(); // macOS drops keyup events while Cmd is down
    });
    window.addEventListener('blur', () => this.clear());
    document.addEventListener('visibilitychange', () => document.hidden && this.clear());
  }

  /** `code` names the key or button, so it can be released later. */
  press(code: string, dir: Dir) {
    this.release(code);
    this.held.push({ code, dir });
    this.tapped = dir;
  }
  release(code: string) { this.held = this.held.filter((h) => h.code !== code); }

  clear() { this.held = []; this.tapped = null; this.running = false; }

  get heldDir(): Dir | null {
    const last = this.held[this.held.length - 1];
    return last ? last.dir : null;
  }
  /** A press shorter than one frame still counts once. */
  takeTap(): Dir | null {
    const t = this.tapped;
    this.tapped = null;
    return t;
  }
}

export const input = new Input();
