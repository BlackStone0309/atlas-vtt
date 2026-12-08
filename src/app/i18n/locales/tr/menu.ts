import type { Message } from '../../types';

export const menu = {
  "menu.clearRing": "Halkayı kaldır",
  "menu.conditions": "Durum etkileri",
  "menu.conditionsFor": {"other": "Durum etkileri ({count} karakter simgesi)"},
  "menu.lower": "Azalt: {label}",
  "menu.raise": "Artır: {label}",
  "menu.ring.blue": "Mavi",
  "menu.ring.brown": "Kahverengi",
  "menu.ring.cyan": "Camgöbeği",
  "menu.ring.gray": "Gri",
  "menu.ring.green": "Yeşil",
  "menu.ring.lime": "Açık yeşil",
  "menu.ring.orange": "Turuncu",
  "menu.ring.pink": "Pembe",
  "menu.ring.purple": "Mor",
  "menu.ring.red": "Kırmızı",
  "menu.ring.white": "Beyaz",
  "menu.ring.yellow": "Sarı",
  "menu.ringColour": "Halka rengi: {name}",
  "menu.size": "Boyut",
  "menu.unnamedCondition": "Adsız durum etkisi",
} satisfies Record<string, Message>;
