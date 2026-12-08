import type { Message } from '../../types';

export const openings = {
  "openings.mode": "Açıklıklar",
  "openings.needsLevels": "Önce sahneye bir kat ekle",
  "openings.title": "Açıklık",
  "openings.kind": "Alan türü",
  "openings.open": "Alt kata açık",
  "openings.floor": "Zemin",
  "openings.chasm": "Bu katın altında başka kat yok: açıklık siyah görünür ve üzerine bırakılan karakter simgeleri yerinde kalır.",
  "openings.full": "Bir katta en fazla {count} açıklık ve zemin alanı olabilir. Yenilerini çizmek için birkaçını sil.",
  "openings.fell": {"other": "{count} karakter simgesi {name} katına düştü"},
} satisfies Record<string, Message>;
