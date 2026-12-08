import type { Message } from '../../types';

export const laser = {
  "laser.color.red": "Kırmızı",
  "laser.color.orange": "Turuncu",
  "laser.color.yellow": "Sarı",
  "laser.color.mint": "Nane yeşili",
  "laser.color.sky": "Gök mavisi",
  "laser.color.blue": "Mavi",
  "laser.color.pink": "Pembe",
  "laser.color.white": "Beyaz",
  "laser.colorHint": "Gök mavisi, mavi ve beyaz renk körlüğü olan oyuncular için de belirgin kalır.",
} satisfies Record<string, Message>;
