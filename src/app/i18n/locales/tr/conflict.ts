import type { Message } from '../../types';

export const conflict = {
  "conflict.bothChanged": "Hem sen hem güncelleme bunu değiştirmiş.",
  "conflict.deletedByYou": "Sen silmişsin, güncelleme ise değiştiriyor.",
  "conflict.keepMine": "Benimkini koru",
  "conflict.keepMineAll": "Tümünde benimkini koru",
  "conflict.removedByUpdate": "Güncelleme bunu kaldırıyor, ancak sen değiştirmişsin.",
  "conflict.unknownOrigin": "Senin sürümün güncellemedekinden farklı.",
  "conflict.useUpdate": "Güncellemedekini kullan",
  "conflict.useUpdateAll": "Tümünde güncellemedekini kullan",
} satisfies Record<string, Message>;
