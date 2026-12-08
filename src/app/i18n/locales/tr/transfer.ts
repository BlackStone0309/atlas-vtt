import type { Message } from '../../types';

export const transfer = {
  "transfer.andScenes": {
    "other": "{what} ve {count} bağlantılı sahne"
  },
  "transfer.copied": "{what}, {target} koleksiyonuna kopyalandı",
  "transfer.copy.withScenes": {
    "other": "{count} bağlantılı sahneyle birlikte kopyala"
  },
  "transfer.copy.withoutLinks": "Bağlantılar olmadan kopyala",
  "transfer.copyFailed": "{what} kopyalanamadı: {error}",
  "transfer.linked.copy": {
    "one": "{subject}, bu koleksiyondaki başka bir sahneye bağlı: {names}.",
    "other": "{subject}, bu koleksiyondaki {count} başka sahneye bağlı: {names}."
  },
  "transfer.linked.move": {
    "one": "{subject}, bu koleksiyondaki başka bir sahneyle bağlantılı: {names}.",
    "other": "{subject}, bu koleksiyondaki {count} başka sahneyle bağlantılı: {names}."
  },
  "transfer.linked.rule": "Sahneler yalnızca kendi koleksiyonlarındaki sahnelere bağlanabilir. Bağlantıları korumak için bağlantılı sahneleri de {target} koleksiyonuna taşı veya bağlantıları kaldır.",
  "transfer.linked.title": "Bağlantılı sahneler",
  "transfer.move.withScenes": {
    "other": "{count} bağlantılı sahneyle birlikte taşı"
  },
  "transfer.move.withoutLinks": "Bağlantılar olmadan taşı",
  "transfer.moveFailed": "{what} taşınamadı: {error}",
  "transfer.moved": "{what}, {target} koleksiyonuna taşındı",
  "transfer.openCollection": "Koleksiyonu aç",
  "transfer.pick.confirm.copy": "Kopyala",
  "transfer.pick.confirm.move": "Taşı",
  "transfer.pick.info.copy": "{what} kopyalanıyor",
  "transfer.pick.info.move": "{what} taşınıyor",
  "transfer.pick.target": "Hedef koleksiyon",
  "transfer.pick.title.copy": "Koleksiyona kopyala",
  "transfer.pick.title.move": "Koleksiyona taşı",
  "transfer.selection": "Seçili öğeler"
} satisfies Record<string, Message>;
