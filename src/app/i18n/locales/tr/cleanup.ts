import type { Message } from '../../types';

export const cleanup = {
  "cleanup.backgrounds": {"other": "{count} harita arka planı"},
  "cleanup.roofs": {"other": "{count} çatı"},
  "cleanup.confirm": "Bu bağlantılar haritadan kaldırılsın mı?",
  "cleanup.done": {"other": "Eksik içeriklere ait {count} bağlantı temizlendi"},
  "cleanup.found": "Artık mevcut olmayan görsellere işaret eden {found} bulundu.",
  "cleanup.noMapData": "Harita verilerine erişilemedi",
  "cleanup.nothingMissing": "Eksik içerik bulunamadı",
  "cleanup.title": "Eksik içerik bağlantılarını temizle",
  "cleanup.tokens": {"other": "{count} karakter simgesi"},
} satisfies Record<string, Message>;
