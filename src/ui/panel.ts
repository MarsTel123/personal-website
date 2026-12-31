import { ui, type OptionPage, type PageContent } from '../content';
import { input } from '../world/input';
import { contactForm } from './contactForm';

const el = (tag: string, className = '', text = '') => {
  const e = document.createElement(tag);
  e.className = className;
  e.textContent = text;
  return e;
};

/** A link that opens in a new tab. */
const link = (url: string) => {
  const a = document.createElement('a');
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener';
  return a;
};

/** A small pixel picture. It has no alt text because the title beside it says the same. */
const icon = (src: string) => {
  const img = document.createElement('img');
  img.className = 'icon';
  img.src = src;
  img.alt = '';
  return img;
};

/** The one web page window. Everything in it comes from content.ts. */
class Panel {
  private root = document.getElementById('panel')!;
  open = false;
  private back: (() => void) | null = null;

  constructor() {
    window.addEventListener('keydown', (e) => this.key(e));
  }

  /** Escape goes back one page, then closes. Movement keys and E work on a list of options. */
  private key(e: KeyboardEvent) {
    // defaultPrevented: this press was already used by the game, to open the panel
    if (!this.open || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'Escape') return this.back ? this.back() : this.close();
    const options = [...this.root.querySelectorAll<HTMLButtonElement>('.option')];
    if (!options.length) return;
    const at = options.indexOf(document.activeElement as HTMLButtonElement);
    if (e.code === 'KeyE' && !e.repeat) options[at]?.click();
    const move = ['ArrowDown', 'KeyS'].includes(e.code) ? 1 : ['ArrowUp', 'KeyW'].includes(e.code) ? -1 : 0;
    if (!move) return;
    e.preventDefault();
    options[at < 0 ? 0 : (at + move + options.length) % options.length].focus();
  }

  /** `chosen` is the option to highlight when coming back to a list. */
  show(page: PageContent, chosen = 0) {
    this.back = null;
    this.render(page);
    this.root.querySelectorAll<HTMLButtonElement>('.option')[chosen]?.focus({ preventScroll: true });
  }

  private showOption(parent: PageContent, index: number) {
    this.back = () => this.show(parent, index);
    this.render(parent.options![index]);
  }

  private render(page: PageContent | OptionPage) {
    this.open = input.panelOpen = true;
    const box = el('section', 'window');
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', page.title);

    const bar = el('header');
    const x = el('button', 'close', '×') as HTMLButtonElement;
    x.setAttribute('aria-label', ui.close);
    x.onclick = () => this.close();
    const heading = el('div', 'heading');
    if (this.back) {
      const b = el('button', 'back', ui.back) as HTMLButtonElement;
      b.onclick = () => this.back?.();
      heading.append(b);
    }
    const h1 = el('h1', '', page.title);
    if ('subtitle' in page) h1.append(el('small', '', page.subtitle));
    heading.append(h1);
    bar.append(heading, x);

    const body = el('div', 'body');
    if (page.image !== undefined) {
      const picture = el('div', page.portrait ? 'picture portrait' : 'picture');
      if (page.image) {
        const img = document.createElement('img');
        img.src = page.image;
        img.alt = page.imageAlt ?? '';
        if (page.imageLink) {
          const a = link(page.imageLink);
          a.append(img);
          picture.classList.add('linked');
          picture.append(a);
        } else picture.append(img);
      }
      body.append(picture);
    }
    body.append(...page.lines.map((t) => el('p', t ? '' : 'blank', t)));
    page.options?.forEach((o, i) => {
      const b = el('button', 'option') as HTMLButtonElement;
      const text = el('span', 'option-text');
      text.append(el('strong', '', o.title), el('span', '', o.subtitle));
      if (o.icon) b.append(icon(o.icon));
      b.append(text);
      b.onclick = () => this.showOption(page, i);
      body.append(b);
    });
    for (const a of page.awards ?? []) {
      const card = el('article', 'award');
      const text = el('div');
      text.append(el('h2', '', a.title), el('p', 'award-by', `${a.organization} · ${a.date}`));
      if (a.project) text.append(el('p', 'award-project', a.project));
      text.append(el('p', '', a.description));
      card.append(icon(a.icon), text);
      body.append(card);
    }
    if (page.contact) body.append(contactForm(page.contact));
    if (page.note) body.append(el('p', 'note', page.note));

    const row = el('footer');
    for (const b of page.buttons) {
      const a = link(b.url);
      a.className = 'button';
      a.textContent = b.label;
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
    this.back = null;
    this.root.hidden = true;
    this.root.replaceChildren();
  }
}

export const panel = new Panel();
