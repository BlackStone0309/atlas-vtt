import type { Message } from '../../types';

export const contents = {
  "contents.countOf": "{count} / {total}",
  "contents.includeAll": "{group} grubunun tamamını dahil et",
  "contents.none": "Yok",
  "contents.orphaned": "Yalnızca dahil etmediğin içerikler tarafından kullanılıyor",
  "contents.title": "Paket içeriği",
} satisfies Record<string, Message>;
