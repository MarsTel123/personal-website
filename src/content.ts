// Every word a visitor can read lives in this file. Edit freely:
// no game code needs to change.

export interface PageContent {
  title: string;
  /** Path to a picture inside /public, for example 'images/desk.png'. Empty shows an empty box; leave it out for no box. */
  image?: string;
  imageAlt?: string;
  /** Each entry is one paragraph. An empty string shows a gray placeholder line. */
  lines: string[];
  buttons: { label: string; url: string }[];
  note: string;
  /** Adds a message form that writes an email to this address. */
  contact?: ContactForm;
}

export interface ContactForm {
  email: string;
  subject: string;
  name: string;
  message: string;
  send: string;
  gmail: string;
  copy: string;
  copied: string;
  /** Shown after "send", because the email app does the actual sending. */
  sent: string;
}

/**
 * The name of each house. Used on its roof sign, on the signpost and as its page title.
 * Roof signs fit about 11 letters: A-Z, 0-9 and & - ' . !
 */
export const houseNames = {
  house1: 'About',
  house2: 'Projects',
  house3: 'Experience',
  house4: 'Awards',
  house5: 'Contact',
};

const placeholder = (title: string): PageContent => ({
  title, image: '', imageAlt: '', lines: ['', ''], buttons: [], note: 'Content coming soon',
});

/** Panels, by house id. */
export const pages: Record<string, PageContent> = {
  house1: placeholder(houseNames.house1),
  house2: placeholder(houseNames.house2),
  house3: placeholder(houseNames.house3),
  house4: placeholder(houseNames.house4),
  house5: {
    title: houseNames.house5,
    lines: ['Want to get in touch? Write a message here and it will be addressed to me.'],
    buttons: [],
    note: '',
    contact: {
      email: 'ishankkadadi5283@gmail.com',
      subject: 'Hello from your website',
      name: 'Your name',
      message: 'Message',
      send: 'Open in email app',
      gmail: 'Open in Gmail',
      copy: 'Copy',
      copied: 'Copied!',
      sent: 'Your email should open with the message filled in. Press send there to finish. If nothing opened, copy the address above.',
    },
  },
};

/** Dialogue. Each string is one box of text; the interact key moves to the next. */
export const texts: Record<string, string[]> = {
  signpost: [
    `North-west: ${houseNames.house4}.  North: ${houseNames.house2}.`,
    `West: ${houseNames.house3}.  East, over the bridge: ${houseNames.house5}.`,
    `South-east: ${houseNames.house1}.`,
  ],
  well: ['The water is cool and clear.'],
  // House 1
  bed: ['A soft quilt, still warm from the sun.'],
  fireplace: ['The fire crackles quietly.'],
  chest: ['Neatly folded blankets.'],
  // House 2
  workbench: ['A half-finished gadget. It ticks now and then.'],
  toolshelf: ['Cogs, springs and jars of tiny screws.'],
  crate: ['Spare parts, sorted by colour.'],
  // House 3
  bookshelf: ['Rows of well-loved books.'],
  armchair: ['The perfect spot for a long chapter.'],
  bookpile: ['A teetering stack, waiting to be shelved.'],
  // House 4
  piano: ['One key is a little out of tune.'],
  guitar: ['The strings hum when you walk past.'],
  paints: ['The paint is still wet.'],
  // House 5
  pigeonholes: ['Every letter has its own little nook.'],
  parcels: ['Wrapped with care and tied with ribbon.'],
  mailbag: ['Ready for the morning round.'],
};

export const title = {
  /** Browser tab, and the logo: A-Z, 0-9 and & - ' . ! Long names wrap onto a second line. */
  name: 'Ishank Kadadi',
  subtitle: 'Computer Engineering student at UC Santa Barbara',
  start: 'Press Enter to start',
  startTouch: 'Tap to start',
};

export const ui = {
  map: 'Map',
  // Hints inside a house. {name} becomes the name of that house's page.
  hintGo: 'Walk up to the arrow',
  hintUse: 'Press E to open {name}',
  hintUseTouch: 'Tap A to open {name}',
  close: 'Close',
  menuStart: 'Start',
  menuControls: 'Controls',
  back: 'Back',
  controls: [
    ['Walk', 'WASD or arrow keys'],
    ['Run', 'Hold Shift'],
    ['Look or use', 'E, Space or Enter'],
    ['Show or hide map', 'M'],
    ['Close a page', 'Escape'],
  ],
  controlsTouch: [
    ['Walk', 'D-pad'],
    ['Look or use', 'A button'],
    ['Show or hide map', 'Tap the map'],
    ['Close a page', 'X button'],
  ],
};
