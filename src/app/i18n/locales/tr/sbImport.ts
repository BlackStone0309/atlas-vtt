import type { Message } from '../../types';

export const sbImport = {
  "sbImport.status.ready": "Hazır",
  "sbImport.status.imported": "Zaten içe aktarılmış",
  "sbImport.status.missingImage": "Görsel eksik",
  "sbImport.status.remoteImage": "Uzak görsel",
  "sbImport.status.conflict": "Çakışma",
  "sbImport.scanFailed": "İstatistik blokları taranamadı.",
  "sbImport.loadFailed": "İstatistik bloğu görselleri yüklenemedi.",
  "sbImport.unspecified": "Belirtilmemiş",
  "sbImport.intro": "Bir sistem veya düzen seç, ardından içe aktarılacak yaratıkları ekle. Önizleme kartlarından etiketlerini, kırpma alanlarını ve çerçevelerini düzenle.",
  "sbImport.layout": "Sistem / düzen",
  "sbImport.allLayouts": "Tüm düzenler",
  "sbImport.search": "İstatistik bloklarında ara",
  "sbImport.searchPlaceholder": "Yaratıklarda veya klasörlerde ara…",
  "sbImport.selectShown": "Görünenlerin tümünü seç",
  "sbImport.list": "İstatistik blokları",
  "sbImport.added": "İçe aktarma listesine eklendi",
  "sbImport.noMatch": "Aramana uyan istatistik bloğu yok.",
  "sbImport.noneFound": "İstatistik bloğu notu bulunamadı. Fantasy Statblocks eklentisinde ön bilgi (frontmatter) ayrıştırmayı etkinleştir veya bir nota statblock kod bloğu ekle.",
  "sbImport.noneFoundInVault": "Kasanda istatistik bloğu notu bulunamadı.",
  "sbImport.scanAgain": "Yeniden tara",
  "sbImport.back": "Önizlemelere dön",
  "sbImport.loadingImages": "Görseller yükleniyor…",
  "sbImport.addN": "{count} öğeyi içe aktarma listesine ekle",
  "sbImport.scanningNotes": "Notlar taranıyor",
  "sbImport.loadingImagesStatus": "Görseller yükleniyor"
} satisfies Record<string, Message>;
