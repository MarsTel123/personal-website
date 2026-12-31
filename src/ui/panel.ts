import { ui, type PageContent } from '../content';
import { input } from '../world/input';
import { contactForm } from './contactForm';

const el = (tag: string, className = '', text = '') => {
  const e = document.createElement(tag);
  e.className = className;
  e.textContent = text;
  return e;
};

/** The one web page window. Everything in it comes from content.ts. */
class Panel {
  private root = document.getElementById('panel')!;
  open = false;

  constructor() {
    window.addEventListener('keydown', (e) => { if (this.open && e.code === 'Escape') this.close(); });
  }

  show(page: PageContent) {
    this.open = input.panelOpen = true;
    const box = el('section', 'window');
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', page.title);

    const bar = el('header');
    const x = el('button', 'close', '×') as HTMLButtonElement;
    x.setAttribute('aria-label', ui.close);
    x.onclick = () => this.close();
    bar.append(el('h1', '', page.title), x);

    const body = el('div', 'body');
    if (page.image !== undefined) {
      const picture = el('div', page.portrait ? 'picture portrait' : 'picture');
      if (page.image) {
        const img = document.createElement('img');
        img.src = page.image;
        img.alt = page.imageAlt ?? '';
        picture.append(img);
      }
      body.append(picture);
    }
    body.append(...page.lines.map((t) => el('p', t ? '' : 'blank', t)));
    if (page.contact) body.append(contactForm(page.contact));
    if (page.note) body.append(el('p', 'note', page.note));

    const row = el('footer');
    for (const b of page.buttons) {
      const a = el('a', 'button', b.label) as HTMLAnchorElement;
      a.href = b.url;
      a.target = '_blank';
      a.rel = 'noopener';
      row.append(a);
    }
    box.append(bar, body);
    if (page.buttons.length || page.note) box.append(row); // finished pages without buttons need no empty row
    this.root.replaceChildren(box);
    this.root.hidden = false;
    x.focus({ preventScroll: true });
  }

  close() {
    this.open = input.panelOpen = false;
    this.root.hidden = true;
    this.root.replaceChildren();
  }
}

export const panel = new Panel();
