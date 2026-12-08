import type { Message } from '../../types';

export const migration = {
  "migration.running": "Atlas: veri dosyaları gizli klasörlere taşınıyor…",
  "migration.errors": "Atlas VTT: Taşıma {count} hatayla tamamlandı. Ayrıntılar için konsolu kontrol et.",
  "migration.done": "Atlas VTT: {count} veri dosyası başarıyla taşındı."
} satisfies Record<string, Message>;
