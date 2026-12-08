import type { Message } from '../../types';

export const review = {
  "review.kind.token": "Karakter simgesi",
  "review.kind.map": "Harita",
  "review.kind.note": "Not",
  "review.kind.statblock": "İstatistik bloğu",
  "review.kind.character": "Karakter",
  "review.kind.scene": "Sahne",
  "review.kind.encounter": "Karşılaşma",
  "review.kind.player": "Oyuncu",
  "review.kind.asset": "Varlık",
  "review.kind.collection": "Koleksiyon",
  "review.kind.file": "Dosya",
  "review.field.name": "Koleksiyon adı",
  "review.field.description": "Açıklama",
  "review.field.tags": "Etiketler",
  "review.field.settings": "Koleksiyon ayarları"
} satisfies Record<string, Message>;
