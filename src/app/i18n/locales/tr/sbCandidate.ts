import type { Message } from '../../types';

export const sbCandidate = {
  "sbCandidate.imported": "Bir Atlas karakter simgesi zaten bu nota bağlı.",
  "sbCandidate.unresolved": "İstatistik bloğu bulunamadı. Adını veya not bağlantısını kontrol et.",
  "sbCandidate.noImage": "Karakter simgesi oluşturmak için bu istatistik bloğuna bir görsel ekle.",
  "sbCandidate.remote": "Görseli kasana kaydet ve istatistik bloğundan bağlantı ver.",
  "sbCandidate.missingImage": "Bağlantılı görsel eksik veya biçimi desteklenmiyor.",
  "sbCandidate.ready": "Bağlantılı karakter simgesi oluşturmaya hazır."
} satisfies Record<string, Message>;
