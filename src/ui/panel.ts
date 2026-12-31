import { pages, ui, type Guide, type OptionPage, type PageContent } from '../content';
import { linkedPage, setHash, type Link } from '../links';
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
  a.rel = 'noopener noreferrer';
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

const guideSteps = (guide: Guide) => {
  const box = el('section', 'guide');
  const list = el('ol');
  for (const step of guide.steps) {
    const item = el('li', '', step.text);
    for (const code of step.code ?? []) {
      const block = el('div', 'code');
      const copy = el('button', 'copy', ui.copy) as HTMLButtonElement;
      copy.setAttribute('aria-label', [ui.copy, code.label].filter(Boolean).join(': '));
      const pre = el('pre', '', code.text);
      copy.onclick = async () => {
        try {
          await navigator.clipboard.writeText(code.text);
          copy.textContent = ui.copied;
          setTimeout(() => { copy.textContent = ui.copy; }, 1500);
        } catch { getSelection()?.selectAllChildren(pre); } // not allowed: select it, ready to copy by hand
      };
      block.append(el('span', '', code.label ?? ''), copy, pre);
      item.append(block);
    }
    list.append(item);
  }
  box.append(el('h2', '', guide.title), el('p', '', guide.intro), list, el('p', 'guide-note', guide.note));
  return box;
};

/** The one web page window. Everything in it comes from content.ts. */
class Panel {
  private root = document.getElementById('panel')!;
  open = false;
  private back: (() => void) | null = null;

  constructor() {
    window.addEventListener('keydown', (e) => this.key(e));
    // Escape pressed while the demo has the keyboard: the demo passes it on
    window.addEventListener('message', (e) => {
      const frame = this.root.querySelector('iframe');
      if (frame && e.source === frame.contentWindow && e.data === 'demo:escape') this.escape();
    });
    window.addEventListener('hashchange', () => {
      const link = linkedPage();
      if (!link) return;
      if (document.getElementById('title')!.hidden) this.showLink(link);
      else location.reload(); // still on the title screen: start again from the link
    });
  }

  private escape() { return this.back ? this.back() : this.close(); }

  /** Escape goes back one page, then closes. Movement keys and E work on a list of options. */
  private key(e: KeyboardEvent) {
    // defaultPrevented: this press was already used by the game, to open the panel
    if (!this.open || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'Escape') return this.escape();
    const options = [...this.root.querySelectorAll<HTMLButtonElement>('.option')];
    const typing = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement;
    const has = (...codes: string[]) => codes.includes(e.code);
    const down = has('ArrowDown', 'KeyS') ? 1 : has('ArrowUp', 'KeyW') ? -1 : 0;
    const right = has('ArrowRight', 'KeyD') ? 1 : has('ArrowLeft', 'KeyA') ? -1 : 0;
    if (!options.length) { // a page of text: up and down scroll it
      if (typing || !down) return;
      e.preventDefault();
      this.root.querySelector('.body')?.scrollBy(0, down * 60);
      return;
    }
    const at = options.indexOf(document.activeElement as HTMLButtonElement);
    if (e.code === 'KeyE' && !e.repeat) options[at]?.click();
    if (!down && !right) return;
    e.preventDefault();
    const next = at < 0 ? 0 : right ? (at + right + options.length) % options.length : this.below(options, at, down);
    options[next].focus();
  }

  /** The option in the next row down (or up), nearest sideways. Wraps around at the ends. */
  private below(options: HTMLElement[], at: number, down: number) {
    const spots = options.map((o) => ({ x: o.offsetLeft + o.offsetWidth / 2, y: o.offsetTop }));
    const rows = [...new Set(spots.map((s) => s.y))].sort((a, b) => a - b);
    const y = rows[(rows.indexOf(spots[at].y) + down + rows.length) % rows.length];
    let best = at, gap = Infinity;
    spots.forEach((s, i) => {
      const d = Math.abs(s.x - spots[at].x);
      if (s.y === y && d < gap) { best = i; gap = d; }
    });
    return best;
  }

  showLink(link: Link) { this.showOption(pages[link.house], link.index); }

  /** `chosen` is the option to highlight when coming back to a list. */
  show(page: PageContent, chosen = 0) {
    this.back = null;
    setHash();
    this.render(page);
    this.root.querySelectorAll<HTMLButtonElement>('.option')[chosen]?.focus({ preventScroll: true });
  }

  private showOption(parent: PageContent, index: number) {
    this.back = () => this.show(parent, index);
    const page = parent.options![index];
    setHash(page.hash);
    this.render(page);
  }

  private render(page: PageContent | OptionPage) {
    this.open = input.panelOpen = true;
    const box = el('section', page.cards ? 'window wide' : 'window');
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
    const h1 = el('h1');
    if ('titleLink' in page && page.titleLink) {
      const a = link(page.titleLink);
      a.textContent = page.title;
      h1.append(a);
    } else h1.append(page.title);
    if ('subtitle' in page) h1.append(el('small', '', page.subtitle));
    heading.append(h1);
    bar.append(heading, x);

    const body = el('div', 'body');
    if (page.image) {
      const picture = el('div', page.portrait ? 'picture portrait' : 'picture');
      const img = document.createElement('img');
      img.src = page.image;
      img.alt = page.imageAlt ?? '';
      if (page.imageLink) {
        const a = link(page.imageLink);
        a.append(img);
        picture.classList.add('linked');
        picture.append(a);
      } else picture.append(img);
      body.append(picture);
    }
    body.append(...page.lines.map((t) => el('p', '', t)));
    if ('subtitle' in page) {
      if (page.about) {
        body.append(el('h2', '', page.about.title));
        for (const t of page.about.topics) body.append(el('h3', '', t.title), ...t.lines.map((l) => el('p', '', l)));
      }
      for (const { title, items } of page.lists ?? []) {
        const list = el('ul', 'points');
        for (const { name, text } of items) {
          const item = el('li');
          if (name) item.append(el('strong', '', `${name}: `));
          item.append(text);
          list.append(item);
        }
        body.append(el('h2', '', title), list);
      }
      if (page.built?.length) {
        const list = el('ul', 'built');
        list.append(...page.built.map((t) => el('li', '', t)));
        body.append(el('h2', '', page.builtTitle ?? ui.built), list);
      }
      if (page.skills?.length) {
        const list = el('ul', 'skills');
        list.append(...page.skills.map((t) => el('li', '', t)));
        body.append(el('h2', '', ui.skills), list);
      }
    }
    const list = el('div', page.cards ? 'options cards' : 'options');
    page.options?.forEach((o, i) => {
      const b = el('button', 'option') as HTMLButtonElement;
      const text = el('span', 'option-text');
      text.append(el('strong', '', o.title), el('span', '', o.subtitle));
      if (o.summary) text.append(el('span', 'summary', o.summary));
      if (o.icon) b.append(icon(o.icon));
      b.append(text);
      b.onclick = () => this.showOption(page, i);
      list.append(b);
    });
    if (page.options) body.append(list);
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
    if ('subtitle' in page) {
      const { demo, guide } = page;
      if (demo) {
        row.append(this.tryButton(body, ui.demoClose, () => {
          const box = el('div', 'demo');
          const frame = document.createElement('iframe');
          frame.src = demo.url;
          frame.title = demo.title;
          box.append(frame);
          if (demo.note) box.append(el('p', '', demo.note));
          return box;
        }, box));
        if (demo.fullScreen) {
          const full = link(demo.url);
          full.className = 'button';
          full.textContent = ui.demoFull;
          row.append(full);
        }
      }
      if (guide) row.append(this.tryButton(body, ui.guideClose, () => guideSteps(guide)));
    }
    for (const b of page.buttons) {
      const a = link(b.url);
      a.className = b.small ? 'button small' : 'button';
      a.textContent = b.label;
      row.append(a);
    }
    box.append(bar, body);
    if (row.childElementCount) box.append(row);
    this.root.replaceChildren(box);
    this.root.hidden = false;
    x.focus({ preventScroll: true });
  }

  /** "Try it" adds something at the top of the page; pressing it again takes it away. `widen` makes the window wider meanwhile. */
  private tryButton(body: HTMLElement, closeLabel: string, make: () => HTMLElement, widen?: HTMLElement) {
    const toggle = el('button', 'button', ui.demo) as HTMLButtonElement;
    let added: HTMLElement | null = null;
    toggle.onclick = () => {
      if (added) { added.remove(); added = null; }
      else {
        added = make();
        body.prepend(added);
        body.scrollTop = 0;
      }
      widen?.classList.toggle('wide', !!added);
      toggle.textContent = added ? closeLabel : ui.demo;
    };
    return toggle;
  }

  close() {
    this.open = input.panelOpen = false;
    setHash();
    this.back = null;
    this.root.hidden = true;
    this.root.replaceChildren();
  }
}

export const panel = new Panel();
