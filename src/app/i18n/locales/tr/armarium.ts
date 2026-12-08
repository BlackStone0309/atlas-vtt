import type { Message } from '../../types';

export const armarium = {
  "armarium.title": "Armarium",
  "armarium.page": "Armarium, Atlas'ın koleksiyon kütüphanesi",
  "armarium.loading": "Armarium yükleniyor",
  "armarium.offlineBody": "Armarium, atlas-vtt.dev üzerinde çalışır ve internet bağlantısı gerektirir.",
  "armarium.command": "Armarium'u aç",
  "armarium.backToLibrary": "Kütüphaneye dön",
  "armarium.openInBrowser": "Tarayıcıda aç",
  "armarium.reload": "Yeniden yükle",
  "armarium.busy": "Başka bir koleksiyon kuruluyor. Önce onun incelemesini tamamla.",
  "armarium.unreachable": "Armarium'a erişilemedi. Bağlantını kontrol edip yeniden dene.",
  "armarium.listFailed": "Armarium beklenen yanıtı vermedi. Biraz sonra yeniden dene.",
  "armarium.notListed": "Bu koleksiyon artık Armarium'da sunulmuyor.",
  "armarium.versionChanged": "Sayfa yüklendikten sonra {name} değişti: artık {version} sürümü sunuluyor. Armarium'u yeniden yükleyip tekrar dene.",
  "armarium.downloading": "{name} indiriliyor…",
  "armarium.downloadFailed": "{name} indirilemedi. Bağlantını kontrol edip yeniden dene.",
  "armarium.otherListing": "Armarium dosyası istenenden farklı bir ilana ait olduğu için hiçbir şey kurulmadı.",
  "armarium.mismatch": "İndirilen {name} dosyası Armarium'da listelenen dosyayla eşleşmediği için hiçbir şey kurulmadı.",
  "armarium.failed": "Armarium üzerinden kurulum başarısız oldu.",
  "armarium.badLink": "Bu kurulum bağlantısı eksik. Koleksiyonu Armarium'da açıp yeniden dene."
} satisfies Record<string, Message>;
