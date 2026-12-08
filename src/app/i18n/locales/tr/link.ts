import type { Message } from '../../types';

export const link = {
  "link.notFound": "İstatistik bloğu bulunamadı: {path}",
  "link.linked": "Karakter simgesi istatistik bloğuna bağlandı",
  "link.moved": "{token} artık {previous} yerine bu istatistik bloğuna bağlı",
  "link.unlinked": "Karakter simgesinin istatistik bloğuyla bağlantısı kaldırıldı",
  "link.created": "{name} üzerinden karakter simgesi oluşturuldu",
  "link.noneCreated": "Karakter simgesi oluşturulmadı.",
  "link.importFailed": "Bu istatistik bloğu içe aktarılamadı.",
  "link.unknown": "Bilinmiyor",
} satisfies Record<string, Message>;
