import type { Message } from '../../types';

export const picker = {
  "picker.none.bases": "“{query}” ile eşleşen veri tabanı yok",
  "picker.none.notes": "“{query}” ile eşleşen not yok",
  "picker.recent": "Son değiştirilenler",
  "picker.results": "Sonuçlar",
  "picker.search.bases": "Veri tabanı ara",
  "picker.search.notes": "Not ara",
  "picker.searchPlaceholder.bases": "Veri tabanlarında ara…",
  "picker.searchPlaceholder.notes": "Notlarda ara…",
} satisfies Record<string, Message>;
