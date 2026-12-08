import type { Message } from '../../types';

export const snapshots = {
  "snapshots.deleteBody": "Anlık kayıt bu haritadan kaldırılır. Haritanın kendisi değişmez.",
  "snapshots.deleteFailed": "Anlık kayıt silinemedi",
  "snapshots.deleteTitle": "“{name}” silinsin mi?",
  "snapshots.empty": "Henüz anlık kayıt yok. Haritayı daha sonra bu duruma döndürmek için mevcut halini kaydet; örneğin bir karşılaşma başlamadan önce.",
  "snapshots.name": "Anlık kayıt adı",
  "snapshots.new": "Yeni anlık kayıt",
  "snapshots.overwriteBody": "Anlık kaydın yerine haritanın şu anki hali kaydedilir. Önceki hali kaybolur.",
  "snapshots.overwriteFailed": "Anlık kaydın üzerine yazılamadı",
  "snapshots.overwriteTitle": "“{name}” kaydının üzerine yazılsın mı?",
  "snapshots.overwriteWithCurrent": "Mevcut haritayla üzerine yaz",
  "snapshots.renameFailed": "Anlık kaydın adı değiştirilemedi",
  "snapshots.renameNamed": "{name} adını değiştir",
  "snapshots.restoreBody": "Bu haritadaki karakter simgeleri, işaretçiler, savaş sisi, çizimler, inisiyatif ve diğer her şey bu anlık kayıttaki haline döner.",
  "snapshots.restoreFailed": "Anlık kayıt geri yüklenemedi",
  "snapshots.restoreNamed": "{name} kaydını geri yükle",
  "snapshots.restoreTitle": "“{name}” geri yüklensin mi?",
  "snapshots.restoreWarning": "O zamandan beri yapılan değişiklikler kaybolur ve geri alınamaz. Bunları korumak için önce bir anlık kayıt oluştur.",
  "snapshots.restored": "“{name}” geri yüklendi",
  "snapshots.saveFailed": "Anlık kayıt kaydedilemedi",
  "snapshots.savedAt": "{date} tarihinde kaydedildi",
  "snapshots.updatedAt": "{date} tarihinde güncellendi",
  "snapshots.defaultName": "Anlık kayıt"
} satisfies Record<string, Message>;
