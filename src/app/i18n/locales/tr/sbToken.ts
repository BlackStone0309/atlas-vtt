import type { Message } from '../../types';

export const sbToken = {
  "sbToken.readFailed": "Bu istatistik bloğu okunamadı. Yeniden taramayı dene.",
  "sbToken.noteGone": "İstatistik bloğunun notu artık mevcut değil.",
  "sbToken.unrecognized": "Bu notta tanınan bir istatistik bloğu yok.",
  "sbToken.imageGone": "Kaynak görsel artık mevcut değil.",
  "sbToken.created": "Karakter simgesi oluşturuldu.",
  "sbToken.failed": "Bu karakter simgesi oluşturulamadı."
} satisfies Record<string, Message>;
