import type { Message } from '../../types';

export const exportDialog = {
  "exportDialog.author": "Yazar",
  "exportDialog.authorPlaceholder": "Yükleyen kişilere gösterilir",
  "exportDialog.closeHint": "Dışa aktarmadan kapat",
  "exportDialog.enterName": "Koleksiyonun için bir ad gir.",
  "exportDialog.exportCollection": "Koleksiyonu dışa aktar",
  "exportDialog.exportNamed": "{name} dışa aktar",
  "exportDialog.exportVersion": "v{version} sürümünü dışa aktar",
  "exportDialog.forkIntro": "Bu koleksiyonu yükledin{from}. Yayımladığında değişikliklerinle birlikte kendi koleksiyonuna dönüşür ve v1 sürümünden başlar. Artık orijinal koleksiyonun güncellemelerini almaz.",
  "exportDialog.fromAuthor": " ({author} tarafından)",
  "exportDialog.includeHint": "Dışa aktarmak için en az bir öğe dahil et",
  "exportDialog.includeOne": "En az bir öğe dahil et.",
  "exportDialog.tooLargeToShare": "Bu seçimin boyutu {size}; Armarium en fazla {limit} kabul ediyor. Bazı öğeleri çıkar veya koleksiyonu iki parça halinde paylaş.",
  "exportDialog.missing": {
    "one": "Bağlantılı {count} dosya eksik ve dahil edilmeyecek:",
    "other": "Bağlantılı {count} dosya eksik ve dahil edilmeyecek:"
  },
  "exportDialog.name": "Ad",
  "exportDialog.notes": "Sürüm notları",
  "exportDialog.notesPlaceholder": "Bu sürümde neler yeni?",
  "exportDialog.publish": "Yayımla",
  "exportDialog.publishNamed": "{name} koleksiyonunu kendi koleksiyonun olarak yayımla",
  "exportDialog.publishOwn": "Kendi koleksiyonun olarak yayımla",
  "exportDialog.sameVersion": "Son yayımladığın sürümle aynı. v{version} sürümünü yükleyenler bunun değiştirilmiş bir kopyasını görecek.",
  "exportDialog.version": "Sürüm",
  "exportDialog.versionInvalid": "Sürüm numarası en az {min} olan bir tam sayı olmalı.",
  "exportDialog.shareInArmarium": "Armarium'da paylaş",
  "exportDialog.shareIntro": "Armarium'da paylaşılacak içeriği seç. Atlas koleksiyonu paketler ve yükler; dosya olarak hiçbir şey kaydedilmez ve sürüm ancak yayımlandığında buraya kaydedilir.",
  "exportDialog.uploadVersion": "v{version} sürümünü yükle",
  "exportDialog.uploadHint": "Koleksiyonu paketleyip Armarium'a yükle",
  "exportDialog.closeShareHint": "Paylaşmadan kapat",
  "exportDialog.zipHint": "Koleksiyonu başkalarına verebileceğin bir .zip dosyası olarak kaydet"
} satisfies Record<string, Message>;
