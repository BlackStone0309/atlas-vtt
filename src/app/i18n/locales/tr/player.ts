import type { Message } from '../../types';

export const player = {
  "player.frozen": "Oyuncu görünümü duraklatıldı",
  "player.unfrozen": "Oyuncu görünümü devam ediyor",
  "player.nothingToFreeze": "Bu sahne henüz oyunculara gösterilmediği için duraklatılacak bir şey yok",
  "player.notOpen": "Oyuncu penceresi açık değil",
  "player.isMain": "Hata: Oyuncu penceresi ana pencere",
  "player.connecting": "Oyun oturumuna bağlanılıyor…",
  "player.paused": "Kamera duraklatıldı",
  "player.title": "Atlas oyuncu görünümü",
  "player.setupFailed": "Oyuncu penceresi hazırlanamadı",
  "player.toggleFullScreen": "Oyuncu penceresinde tam ekranı aç / kapat",
} satisfies Record<string, Message>;
