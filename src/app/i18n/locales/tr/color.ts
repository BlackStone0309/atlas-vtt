import type { Message } from '../../types';

export const color = {
  "color.auto": "Otomatik",
  "color.black": "Siyah",
  "color.blue": "Mavi",
  "color.gray": "Gri",
  "color.green": "Yeşil",
  "color.magenta": "Macenta",
  "color.orange": "Turuncu",
  "color.pink": "Pembe",
  "color.purple": "Mor",
  "color.red": "Kırmızı",
  "color.white": "Beyaz",
  "color.yellow": "Sarı",
  "color.cyan": "Camgöbeği",
  "color.brown": "Kahverengi",
  "color.default": "Varsayılan",
} satisfies Record<string, Message>;
