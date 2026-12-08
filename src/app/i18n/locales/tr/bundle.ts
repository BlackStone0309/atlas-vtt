import type { Message } from '../../types';

export const bundle = {
  "bundle.backedUp": " Değiştirilen dosyalar {folder} klasörüne yedeklendi.",
  "bundle.checking": "Koleksiyon kontrol ediliyor…",
  "bundle.exportFailed": "Dışa aktarma başarısız oldu",
  "bundle.exported": "Koleksiyon dışa aktarıldı",
  "bundle.exporting": "Koleksiyon dışa aktarılıyor",
  "bundle.filesRemoved": {
    "one": "{count} dosya kaldırıldı",
    "other": "{count} dosya kaldırıldı"
  },
  "bundle.filesWritten": {
    "one": "{count} dosya yazıldı",
    "other": "{count} dosya yazıldı"
  },
  "bundle.switchedNotes": {
    "one": "{count} istatistik bloğu artık şablon kopyalarını kullanıyor.",
    "other": "{count} istatistik bloğu artık şablon kopyalarını kullanıyor."
  },
  "bundle.group.encounters": "Karşılaşmalar",
  "bundle.group.maps": "Haritalar",
  "bundle.group.notes": "Notlar",
  "bundle.group.scenes": "Sahneler",
  "bundle.group.statblocks": "İstatistik blokları",
  "bundle.group.templates": "İstatistik bloğu şablonları",
  "bundle.group.tokens": "Karakter simgeleri",
  "bundle.importFailed": "İçe aktarma başarısız oldu",
  "bundle.imported": "{name} içe aktarıldı.",
  "bundle.importedTitle": "Koleksiyon içe aktarıldı",
  "bundle.importing": "Koleksiyon içe aktarılıyor",
  "bundle.keptLocal": {
    "one": "{count} öğe önceki hâliyle korundu",
    "other": "{count} öğe önceki hâliyle korundu"
  },
  "bundle.nameTaken": "“{name}” adlı bir koleksiyon zaten var.",
  "bundle.nameVersion": "“{name}” v{version}",
  "bundle.packed": "“{name}” v{version} ({assets}, {files}), {file} dosyasına paketlendi.",
  "bundle.preparing": "Hazırlanıyor…",
  "bundle.reading": "Paket okunuyor…",
  "bundle.recordFailed": "{packed} Bu kasa sürüm kaydını oluşturamadı ({error}). Başka bir sürüm paylaşmadan önce yeniden dışa aktar.",
  "bundle.updated": "{name} güncellendi: {parts}.{backup}",
  "bundle.updatedTitle": "Koleksiyon güncellendi",
  "bundle.writing": "Yazılıyor…",
  "bundle.comparing": "Kasanla karşılaştırılıyor…",
  "bundle.ready": "Hazır",
  "bundle.registering": "İçerikler kayda alınıyor…",
  "bundle.done": "Tamamlandı",
  "bundle.compressing": "Sıkıştırılıyor…",
  "bundle.step.writing": "Dosyalar yazılıyor: {n}/{total}…",
  "bundle.step.cleaning": "Dosyalar temizleniyor: {n}/{total}…",
  "bundle.step.adding": "Dosyalar ekleniyor: {n}/{total}…",
  "bundle.step.checking": "Dosyalar kontrol ediliyor: {n}/{total}…",
  "bundle.notExport": "Bu dosya Atlas koleksiyon dışa aktarımı değil.",
  "bundle.tooNew": "Bu koleksiyon daha yeni bir Atlas sürümünden dışa aktarılmış. İçe aktarmak için Atlas'ı güncelle.",
  "bundle.tooOld": "Bu koleksiyon paketi içe aktarılamayacak kadar eski.",
  "bundle.damaged": "Bu koleksiyon paketi bozuk.",
  "bundle.unsafe": "Bu koleksiyon paketinde Atlas'ın yazmayacağı bir dosya var: {path}",
  "bundle.checksum": {
    "one": "Koleksiyon paketi bozuk: {count} dosyanın sağlama toplamı eşleşmiyor ({names}). Hiçbir şey içe aktarılmadı.",
    "other": "Koleksiyon paketi bozuk: {count} dosyanın sağlama toplamı eşleşmiyor ({names}). Hiçbir şey içe aktarılmadı."
  }
} satisfies Record<string, Message>;
