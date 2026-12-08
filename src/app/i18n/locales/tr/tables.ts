import type { Message } from '../../types';

export const tables = {
  "tables.card.dice": "{formula} atıldı",
  "tables.card.rolled": "{die} zarının sonucu: {total}",
  "tables.copied": "Sonuç kopyalandı",
  "tables.copy": "Markdown olarak kopyala",
  "tables.copyFailed": "Sonuç kopyalanamadı",
  "tables.covered": {
    "one": "{count} sonuç, tüm zar değerleri kapsanıyor",
    "other": "{count} sonuç, tüm zar değerleri kapsanıyor"
  },
  "tables.die": "{die} atılır",
  "tables.empty": "Henüz rastgele sonuç tablosu yok",
  "tables.even": {
    "one": "{count} satır, eşit olasılıklı",
    "other": "{count} satır, eşit olasılıklı"
  },
  "tables.fromNote": "Bir nottaki tabloyu kullan",
  "tables.generator.lock": "Yeniden zar atarken {part} sonucunu koru",
  "tables.generator.open": "Aç",
  "tables.generator.parts": {
    "one": "{count} bölüm, hepsi birlikte atılır",
    "other": "{count} bölüm, hepsi birlikte atılır"
  },
  "tables.generator.rerollPart": "{part} için yeniden zar at",
  "tables.generator.rerollUnlocked": "Kilitli olmayanlar için yeniden zar at",
  "tables.generator.save": "Not olarak kaydet",
  "tables.generator.saveFailed": "Sonuç not olarak kaydedilemedi",
  "tables.generator.saved": "“{name}” kaydedildi.",
  "tables.group.generators": "Oluşturucular",
  "tables.group.items": "Eşyalar",
  "tables.group.text": "Metin",
  "tables.hiddenColumn": "Bunu yalnızca sen görürsün",
  "tables.kind.generator": "Oluşturucu",
  "tables.kind.items": "Eşyalar",
  "tables.kind.text": "Metin",
  "tables.loading": "Rastgele sonuç tabloları okunuyor",
  "tables.newTable": "Yeni tablo",
  "tables.import.mode": "Dosyadan içe aktar",
  "tables.import.paste": "Yapıştır",
  "tables.import.source": "Tablo kaynağı",
  "tables.import.chooseFile": "Bir tablo dosyası seç",
  "tables.import.formats": "PDF, XLSX, CSV, TSV, Markdown veya metin. Dosyalar bu cihazda okunur. Görseller için cihazının metin tanıma özelliğini kullanıp metni yapıştır; web siteleri için tabloyu kopyala.",
  "tables.import.reading": "Tablolar aranıyor",
  "tables.import.saving": "Tablo notları kaydediliyor",
  "tables.import.found": "Bulunan tablolar",
  "tables.import.unnamed": "Tablo {number}",
  "tables.import.page": "Sayfa {page}",
  "tables.import.sheet": "Sayfa: {sheet}",
  "tables.import.line": "Satır {line}",
  "tables.import.check": "{name} tablosunu içe aktar",
  "tables.import.preview": "{name} tablosunu önizle",
  "tables.import.nameRequired": "Belirgin bir başlık bulunamadı. Bu tabloyu işaretlemeden önce bir ad gir.",
  "tables.import.headerRow": "İlk satır sütun başlıklarını içeriyor",
  "tables.import.empty": "Bir dosya seç, tablolarını incele ve içe aktaracaklarını işaretle.",
  "tables.import.none": "Desteklenen tablo bulunamadı. Bir tabloyu kopyalayıp Yapıştır seçeneğini kullanmayı dene.",
  "tables.import.save": {
    "one": "{count} tabloyu içe aktar",
    "other": "{count} tabloyu içe aktar"
  },
  "tables.import.saveFailed": "Tablo notları kaydedilemedi. Kaydetmeyi tamamlamak için tekrar dene.",
  "tables.import.retryHint": "Bazı notlar oluşturuldu. Tekrar denediğinde aynı notlar kullanılır. Pencereyi kapatırsan notlar aşağıda gösterilen klasörde kalır.",
  "tables.import.error.tooLarge": "Bu dosya veya içindeki tablolardan biri içe aktarma sınırlarını aşıyor. Daha küçük bir dosya kullan veya tabloyu böl.",
  "tables.import.error.malformed": "Bu dosya güvenli biçimde okunamadı. Dosyayı kontrol et veya tablolarını UTF-8 CSV olarak dışa aktar.",
  "tables.import.error.unsupported": "PDF, XLSX, CSV, TSV, Markdown veya metin dosyası seç.",
  "tables.import.error.password": "Bu PDF parola gerektiriyor. Kilidi kaldırılmış bir kopyayı içe aktar.",
  "tables.import.error.permissions": "Bu PDF metnin çıkarılmasına izin vermiyor.",
  "tables.import.error.pdfUnavailable": "Obsidian'ın PDF okuyucusu yüklenemedi. Obsidian'ı yeniden başlatıp tekrar dene.",
  "tables.import.error.workbookUnsupported": "Bu çalışma kitabındaki formüller, birleştirilmiş hücreler veya biçimlendirilmiş sayılar güvenilir biçimde içe aktarılamıyor. Tabloyu görüntülenen değerleriyle CSV olarak dışa aktar.",
  "tables.import.warning.pdfReview": "Her tabloyu PDF ile karşılaştırarak incele. Algılama, tek sayfadaki eksiksiz zar tablolarını destekler; bazı düzenler ve başlıklar tanınmayabilir.",
  "tables.import.warning.skippedTables": "Bazı tablolar veya düzenler kesin olarak okunamadığından atlandı. Bu tabloları kopyalayıp Yapıştır bölümüne ekle.",
  "tables.import.warning.noText": "Bazı sayfalarda okunabilir metin katmanı yok. Taranmış tablolar bu PDF'den içe aktarılamıyor.",
  "tables.import.warning.pageFailed": "Bazı sayfalar okunamadı. Bu sonuçlar yalnızca başarıyla okunan sayfaları kapsıyor.",
  "tables.noMatch": "Aramayla eşleşen tablo yok",
  "tables.noRepeats": "Sonuçlar tekrarlanmasın",
  "tables.noteGone": "Not artık mevcut değil",
  "tables.nothingToRoll": "Bu tabloda zar atılabilecek satır yok.",
  "tables.openBase": "Veri tabanını aç",
  "tables.openNote": "Notu aç",
  "tables.options": "Tablo seçenekleri",
  "tables.paste.empty": "Burada görmek için bir tablo yapıştır",
  "tables.paste.hint": "PDF, web sayfası, hesap tablosu veya Markdown tablosundan yapıştır.",
  "tables.paste.kind": "Tablonun ürettiği sonuç türü",
  "tables.paste.moreRows": {
    "one": "{count} satır daha",
    "other": "{count} satır daha"
  },
  "tables.paste.name": "Ad",
  "tables.paste.resultColumn": "Sonuç",
  "tables.paste.rollColumn": "Zar sonucu",
  "tables.paste.save": "Kaydet ve zar at",
  "tables.paste.saveFailed": "Tablo not olarak kaydedilemedi",
  "tables.paste.savedIn": "{folder} klasörüne not olarak kaydedildi",
  "tables.paste.text": "Yapıştırılacak tablo",
  "tables.paste.untitled": "Tablo",
  "tables.problems.gap": {
    "one": "{count} boşluk",
    "other": "{count} boşluk"
  },
  "tables.problems.limit": "Fazla büyük: bazı satırlar dışarıda bırakıldı",
  "tables.problems.overlap": {
    "one": "{count} çakışma",
    "other": "{count} çakışma"
  },
  "tables.problems.unreachable": {
    "one": "{count} satıra zarla ulaşılamıyor",
    "other": "{count} satıra zarla ulaşılamıyor"
  },
  "tables.problems.unreadable": {
    "one": "{count} okunamayan sayı",
    "other": "{count} okunamayan sayı"
  },
  "tables.results": {
    "one": "{count} sonuç",
    "other": "{count} sonuç"
  },
  "tables.roll": "Zar at",
  "tables.removeFromList": "Listeden çıkar",
  "tables.removed": "{name} listeden çıkarıldı.",
  "tables.rename": "Yeniden adlandır",
  "tables.renameField": "{name} için yeni ad",
  "tables.rollFailed": "Tablo için zar atılamadı",
  "tables.rollTable": "{name} için zar at",
  "tables.rolledWithResult": {
    "one": "Sonuçla birlikte {dice} atılır",
    "other": "Sonuçla birlikte {dice} atılır"
  },
  "tables.saveFailed": "Tablo ayarı kaydedilemedi",
  "tables.search": "Tablolarda ara",
  "tables.undo": "Geri al",
  "tables.settings.addBase": "Veri tabanı ekle",
  "tables.settings.addNote": "Nottan ekle",
  "tables.settings.addRarity": "Nadirlik ekle",
  "tables.settings.addTables": {
    "one": "{count} tablo ekle",
    "other": "{count} tablo ekle"
  },
  "tables.settings.bases": "Ganimet veri tabanları",
  "tables.settings.hiddenColumns": "Yalnızca sen görürsün",
  "tables.settings.label": "Atlas'taki adı",
  "tables.settings.kindOf": "{name} tablosunun ürettiği sonuç türü",
  "tables.settings.moveRarity": "Sıralamak için sürükle veya Alt ile yön tuşunu kullan",
  "tables.settings.noTables": "Bu notta tablo yok",
  "tables.settings.rarities": "Eşya nadirlikleri",
  "tables.settings.rarityName": "Nadirlik",
  "tables.settings.readFailed": "Not okunamadı",
  "tables.settings.remove": "Bu tablo için artık zar atma",
  "tables.settings.removeRarity": "Nadirliği kaldır",
  "tables.settings.saveFolder": "Sonuçların kaydedileceği klasör",
  "tables.settings.saveFolderNone": "Kaydedilmiyor",
  "tables.settings.systemRarities": "Sistemin nadirliklerini kullan",
  "tables.settings.tables": "Tablolar",
  "tables.settings.tone.none": "Renksiz",
  "tables.settings.toneOf": "{name} rengi",
  "tables.tableGone": "Tablo artık notunda bulunmuyor",
  "tables.tableRenamed": "Konumuna göre “{name}” olarak bulundu",
  "tables.tooLarge": "Not okunamayacak kadar büyük",
  "tables.unit.items": {
    "one": "eşya",
    "other": "eşya"
  },
  "tables.unit.results": {
    "one": "sonuç",
    "other": "sonuç"
  },
  "tables.weighted": "Ağırlıklı",
  "tables.weightedLong": {
    "one": "{count} satır, ağırlığına göre",
    "other": "{count} satır, ağırlığına göre"
  }
} satisfies Record<string, Message>;
