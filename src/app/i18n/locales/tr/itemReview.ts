import type { Message } from '../../types';

export const itemReview = {
  "itemReview.title.statblock-template": "İstatistik bloğu şablonu ekle",
  "itemReview.title.system-preset": "Oyun sistemi ekle",
  "itemReview.title.dice-set": "Zar seti ekle",
  "itemReview.version": "Sürüm {version}",
  "itemReview.outcome.new": "Kütüphanene eklenir.",
  "itemReview.outcome.update": "Kopyan {installed} sürümünden {version} sürümüne güncellenir.",
  "itemReview.outcome.updateUnknown": "Kopyan {version} sürümüne güncellenir.",
  "itemReview.outcome.copy": "Kopyanda değişiklik yaptığın için bu sürüm yanına {name} adıyla eklenir.",
  "itemReview.outcome.differs": "Kütüphanende başka bir sürümü var; bu sürüm yanına {name} adıyla eklenir.",
  "itemReview.outcome.same": "Zaten kütüphanende var.",
  "itemReview.diceSet.new": "{name} zar setiyle birlikte gelir.",
  "itemReview.diceSet.copy": "Zar seti kendi setinin yanına {name} adıyla eklenir.",
  "itemReview.diceSet.same": "Senin {name} zar setini kullanır.",
  "itemReview.notes": "Yenilikler",
  "itemReview.confirm.new": "Ekle",
  "itemReview.confirm.update": "Güncelle",
  "itemReview.confirm.copy": "Kopya ekle",
  "itemReview.confirm.same": "Tamam",
  "itemReview.open": "Aç",
  "itemReview.done.addedTitle": "Kütüphanene eklendi",
  "itemReview.done.updatedTitle": "Güncellendi",
  "itemReview.done.added": "{name} v{version} artık kütüphanende.",
  "itemReview.done.updated": "{name}, v{version} sürümüne güncellendi.",
  "itemReview.done.copied": "{name} v{version}, kendi kopyanın yanında kütüphanene eklendi.",
  "itemReview.done.same": "{name} v{version} zaten kütüphanendeydi."
} satisfies Record<string, Message>;
