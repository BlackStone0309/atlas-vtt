import type { Message } from '../../types';

export const gmScreen = {
  "gmScreen.name": "Sidekick",
  "gmScreen.intro": "Telefonunu veya tabletini ikinci ekran olarak kullan: komut tuşları, ses ve istatistik blokları. {name}, Atlas Online üzerinden çalışır ve ücretsiz bir Atlas hesabı gerektirir.",
  "gmScreen.start": "{name} uygulamasını başlat",
  "gmScreen.starting": "{name} başlatılıyor…",
  "gmScreen.stop": "{name} uygulamasını durdur",
  "gmScreen.controlRunning": "{name} çalışıyor",
  "gmScreen.connecting": "Bağlanıyor…",
  "gmScreen.scan": "Telefonun veya tabletinle tara.",
  "gmScreen.qrLabel": "{name} bağlantısının QR kodu",
  "gmScreen.showQr": "QR kodunu göster",
  "gmScreen.copyLink": "Bağlantıyı kopyala",
  "gmScreen.linkCopied": "Bağlantı kopyalandı",
  "gmScreen.newLink": "Yeni bağlantı",
  "gmScreen.devices": "Cihazlar",
  "gmScreen.noDevices": "Henüz hiçbir cihaza izin verilmedi.",
  "gmScreen.connected": "Bağlı",
  "gmScreen.removeDevice": "{device} cihazını kaldır",
  "gmScreen.copied": "Kopyalandı",
  "gmScreen.copyFailed": "Kopyalanamadı",
  "gmScreen.seenJustNow": "Son görülme: az önce",
  "gmScreen.seenMinutes": "Son görülme: {count} dk önce",
  "gmScreen.seenHours": "Son görülme: {count} sa önce",
  "gmScreen.seenDays": {
    "other": "Son görülme: {count} gün önce"
  },
  "gmScreen.away": "Uzakta",
  "gmScreen.confirmRemove": "Kaldır",
  "gmScreen.confirmRemoveLabel": "{device} cihazını kaldırmak için tekrar bas",
  "gmScreen.newLinkConfirm": "Tüm cihazların bağlantısı kesilir ve yeni kodu taramaları gerekir.",
  "gmScreen.allowTitle": "Bu cihaza izin verilsin mi?",
  "gmScreen.allowBody": "{device}, {name} oturumuna katılmak istiyor. Yalnızca cihazda bu sayı görünüyorsa izin ver:",
  "gmScreen.allow": "İzin ver",
  "gmScreen.refuse": "Reddet",
  "gmScreen.moreWaiting": {
    "other": "{count} cihaz daha bekliyor"
  },
  "gmScreen.signIn": "{name} uygulamasını başlatmak için Atlas hesabında oturum aç. Ücretsiz bir Atlas hesabı yeterli.",
  "gmScreen.relayTooOld": "Sunucu henüz {name} uygulamasını çalıştıramıyor. Daha sonra tekrar dene.",
  "gmScreen.tooMany": "{name} en fazla 16 cihazı kayıtlı tutabilir. Önce birini kaldır.",
  "gmScreen.full": "Son cihaza izin verdiğinde {name} kapasitesi dolmuştu. Başka bir cihaz ayrılınca yeniden istek gönderebilir.",
  "gmScreen.knockNotice": "{device}, {name} oturumuna katılmak istiyor. İzin vermek için oyun yöneticisi ekranını aç.",
  "gmScreen.end.elsewhere": "{name} başka bir kasada veya bilgisayarda başlatıldığı için burada durdu.",
  "gmScreen.end.noAccess": "{name} durdu. {reason}",
  "gmScreen.end.refused": "Sunucu {name} oturumunu sonlandırdı."
} satisfies Record<string, Message>;
