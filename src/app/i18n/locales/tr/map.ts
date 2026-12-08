import type { Message } from '../../types';

export const map = {
  "map.loading": "Harita yükleniyor…",
  "map.readFailed": "Atlas VTT {file} dosyasını okuyamadı ({reason}). Yedeği şu konumda saklandı: {backup}.",
  "map.untitled": "Adsız harita",
  "map.loadingShort": "Harita yükleniyor…",
  "map.clearing": "Önceki veriler temizleniyor…",
  "map.loadingImage": "Harita görseli yükleniyor…",
  "map.processing": "Harita işleniyor · %{percent}",
  "map.restoring": "Harita verileri geri yükleniyor…",
  "map.loadingTokens": "Karakter simgeleri ve işaretler yükleniyor…",
  "map.alignGrid": "Izgarayı hizala",
  "map.detectingGrid": "Izgara algılanıyor…",
  "map.loadingNTokens": {"other": "{count} karakter simgesi yükleniyor…"},
  "map.finalizing": "Son işlemler yapılıyor…",
  "map.noGridFound": "Bu haritada ızgara bulunamadığı için gösterilmiyor.",
  "map.openFailed": "Atlas VTT {name} sahnesini açamadı ({reason}).",
  "map.syncLeavesOutFiles": "Obsidian Sync bu cihazda Atlas sahnelerini ve haritalarını eşitlemiyor. Aktarmak için her cihazda Ayarlar → Sync bölümünden “Diğer tüm dosya türlerini eşitle” seçeneğini aç.",
  "map.imageUnshown": "Atlas VTT {file} harita görselini gösteremedi. {reason}",
  "map.videoTooLarge": "{file} hareketli haritasının boyutu {width} × {height} piksel; bu cihazın oynatabileceği sınırı (kenar başına {side} piksel) aşıyor. İlk kare gösteriliyor.",
  "map.videoUnplayable": "{file} hareketli haritası burada oynatılamıyor, bu yüzden ilk karesi gösteriliyor. {reason}",
} satisfies Record<string, Message>;
