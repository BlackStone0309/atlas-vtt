import type { Message } from '../../types';

export const switcher = {
  "switcher.current": "Geçerli",
  "switcher.jump": "Geç",
  "switcher.navigate": "Gezin",
  "switcher.open": "Aç",
  "switcher.openBoth": "Her iki görünümde aç",
  "switcher.search": "Açık haritalarda ara",
} satisfies Record<string, Message>;
