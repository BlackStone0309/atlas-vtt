import type { Message } from '../../types';

export const mapIcon = {
  "mapIcon.doorOpen": "Açık kapı",
  "mapIcon.doorClosed": "Kapalı kapı",
  "mapIcon.lock": "Kilitli",
  "mapIcon.key": "Anahtar",
  "mapIcon.trap": "Tuzak",
  "mapIcon.danger": "Tehlike",
  "mapIcon.fire": "Ateş",
  "mapIcon.loot": "Ganimet",
  "mapIcon.treasure": "Hazine",
  "mapIcon.combat": "Çatışma",
  "mapIcon.tracks": "İzler",
  "mapIcon.blocked": "Kapalı geçit",
} satisfies Record<string, Message>;
