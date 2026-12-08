import type { Message } from '../../types';

export const sort = {
  "sort.current": "{field} alanına göre sırala (değiştirmek için tıkla)",
  "sort.ascending": "{field} alanına göre artan sırala",
  "sort.descending": "{field} alanına göre azalan sırala",
  "sort.name": "Ad",
  "sort.date": "Değiştirilme tarihi",
  "sort.type": "Tür",
  "sort.rating": "Puan",
} satisfies Record<string, Message>;
