import type { ContactForm } from '../content';

// Kept while the page is open, so closing the window by accident doesn't lose a message.
const draft = { name: '', message: '' };

function make<K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, unknown> = {}, ...kids: Node[]): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  Object.assign(e, props);
  e.append(...kids);
  return e;
}

/** A message form with no server: it fills in an email that the visitor sends themselves. */
export function contactForm(c: ContactForm): HTMLFormElement {
  const name = make('input', { name: 'name', autocomplete: 'name', maxLength: 80, value: draft.name });
  const message = make('textarea', { name: 'message', required: true, maxLength: 1500, value: draft.message });
  name.oninput = () => { draft.name = name.value; };
  message.oninput = () => { draft.message = message.value; };

  const status = make('p', { className: 'status' });
  status.setAttribute('role', 'status');

  const copy = make('button', { type: 'button', textContent: c.copy });
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(c.email);
      copy.textContent = c.copied;
      setTimeout(() => { copy.textContent = c.copy; }, 1800);
    } catch { // clipboard blocked: select the address so it can be copied by hand
      getSelection()?.selectAllChildren(link);
    }
  };
  const link = make('a', { href: `mailto:${c.email}`, textContent: c.email });

  const text = () => {
    const from = name.value.trim(), body = message.value.trim() + (from ? `\n\n${from}` : '');
    return { subject: encodeURIComponent(c.subject), body: encodeURIComponent(body.replace(/\r?\n/g, '\r\n')) };
  };
  const gmail = make('button', { type: 'button', textContent: c.gmail });
  gmail.onclick = () => {
    if (!form.reportValidity()) return;
    const { subject, body } = text();
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(c.email)}&su=${subject}&body=${body}`, '_blank', 'noopener');
    status.textContent = c.sent;
  };

  const form = make('form', { className: 'contact' },
    make('div', { className: 'address' }, link, copy),
    make('label', { textContent: c.name }, name),
    make('label', { textContent: c.message }, message),
    make('div', { className: 'actions' }, make('button', { type: 'submit', textContent: c.send }), gmail),
    status,
  );
  form.onsubmit = (e) => {
    e.preventDefault();
    const { subject, body } = text();
    window.open(`mailto:${c.email}?subject=${subject}&body=${body}`, '_self');
    status.textContent = c.sent;
  };
  return form;
}
