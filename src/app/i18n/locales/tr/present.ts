import type { Message } from '../../types';

export const present = {
  "present.noMap": "Oyuncu görünümüne gönderilecek etkin harita yok",
  "present.noCanvas": "Harita çizim alanı bulunamadı. Bir haritanın yüklü olduğundan emin ol.",
  "present.shows": "Oyuncu görünümünde {name} gösteriliyor",
  "present.shownElsewhere": "Oyuncular {name} görüyor; yerel oyuncu penceresi kapalı kalıyor",
  "present.shownElsewhere.mobile": "Oyuncular {name} görüyor",
  "present.chosen": "Oyuncu penceresini açtığında oyuncular {name} görecek",
  "present.sceneLevel": "{scene}: {level}",
  "present.reconnect": "Yeniden bağlanmak için gösterilen sahneyi aç ve oyuncu görünümüne gönder.",
  "present.loadFailed": "Gösterilen sahne yüklenemedi. Yeniden bağlanmak için bir sahne gönder.",
} satisfies Record<string, Message>;
