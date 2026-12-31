import { pages } from './content';

export interface Link { house: string; index: number }

/** The page an address like #projects-larp points to. */
export function linkedPage(): Link | null {
  const hash = location.hash.slice(1);
  if (!hash) return null;
  for (const [house, page] of Object.entries(pages)) {
    const index = page.options?.findIndex((o) => o.hash === hash) ?? -1;
    if (index >= 0) return { house, index };
  }
  return null;
}

/** Keeps the address bar matching the open page, so it can be copied and shared. */
export function setHash(hash = '') {
  if (location.hash.slice(1) === hash) return;
  history.replaceState(null, '', hash ? `#${hash}` : location.pathname + location.search);
}
