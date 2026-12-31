const LETTER_MS = 24;

/** The text box at the bottom of the screen. */
class Dialogue {
  private box = document.getElementById('dialogue')!;
  private text = this.box.querySelector('p')!;
  private pages: string[] = [];
  private timer = 0;
  open = false;

  constructor() { this.box.addEventListener('click', () => this.advance()); }

  show(pages: string[]) {
    if (!pages?.length) return;
    this.open = true;
    this.pages = [...pages];
    this.box.hidden = false;
    this.type();
  }

  /** First press completes the text, the next one moves on or closes. */
  advance() {
    if (this.timer) return this.finish();
    this.pages.shift();
    if (this.pages.length) return this.type();
    this.open = false;
    this.box.hidden = true;
  }

  private type() {
    const full = this.pages[0];
    let shown = 0;
    this.box.classList.remove('done');
    const draw = () => {
      // the untyped rest is present but invisible, so words never jump between lines
      const rest = document.createElement('span');
      rest.textContent = full.slice(shown);
      this.text.replaceChildren(full.slice(0, shown), rest);
    };
    draw();
    this.timer = window.setInterval(() => {
      shown++;
      draw();
      if (shown >= full.length) this.finish();
    }, LETTER_MS);
  }

  private finish() {
    clearInterval(this.timer);
    this.timer = 0;
    this.text.textContent = this.pages[0];
    this.box.classList.add('done');
  }
}

export const dialogue = new Dialogue();
