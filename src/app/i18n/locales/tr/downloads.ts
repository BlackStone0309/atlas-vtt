import type { Message } from '../../types';

export const downloads = {
  "downloads.title": "İndirmeler",
  "downloads.buttonActive": "İndirmeler, %{percent}",
  "downloads.queued": "Sırada",
  "downloads.percent": "%{percent}",
  "downloads.cancelled": "İptal edildi",
  "downloads.failed": "İndirme başarısız",
  "downloads.done": "Tamamlandı · {size}",
  "downloads.amount": "{done} / {total}",
  "downloads.left": "Kalan süre: {time}",
  "downloads.cancel": "İptal",
  "downloads.retry": "Tekrar dene",
  "downloads.show": "Göster",
  "downloads.clear": "Tamamlananları temizle",
  "downloads.reason.unavailable": "Sunucu kullanılamıyor",
  "downloads.reason.damaged": "İndirilen dosya bozuk",
  "downloads.reason.folder": "Klasöre erişilemiyor",
  "downloads.reason.disk": "Kaydedilemedi",
  "downloads.reason.connection": "Bağlantı yok",
  "downloads.finishedOne": "{title} indirildi",
  "downloads.finishedMany": {
    "other": "{count} indirme tamamlandı"
  }
} satisfies Record<string, Message>;
