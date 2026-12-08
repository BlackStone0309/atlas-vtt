import type { Message } from '../../types';

export const notice = {
  "notice.dashboardOpenFailed": "Kontrol paneli açılırken hata oluştu",
  "notice.openImageFirst": "Önce bir görsel dosyası aç",
  "notice.measuresFull": "Bir harita {count} ölçüm saklayabilir. Yeni bir ölçüm saklamak için birini sil.",
  "notice.drawingsFull": "Bir harita {count} çizim içerebilir. Daha fazla çizmek için birkaçını sil.",
  "notice.textsFull": "Bir harita {count} metin içerebilir. Yeni metin eklemek için birini sil.",
  "notice.drawingCutFull": "Bu çizim daha fazla bölünemez. Tamamını sil.",
  "notice.drawingsLeftOut": "Bu haritada {count} sınırını aşan çizim var. Yalnızca ilk {count} çizim gösteriliyor.",
  "notice.textsLeftOut": "Bu haritada {count} sınırını aşan metin var. Yalnızca ilk {count} metin gösteriliyor.",
  "notice.restartForAtlas": "Atlas'ın önceki sürümü hâlâ yüklü. Bu sürümü yüklemek için Obsidian'ı yeniden başlat.",
  "notice.systemTooOld": "Bu cihazın işletim sistemi Atlas için fazla eski.",
  "notice.settingsUnread": "Atlas ayar dosyasını okuyamadı; şimdilik varsayılan ayarlar kullanılıyor. Dosyayı korumak için yeniden okuyabilene kadar ayarlar kaydedilmeyecek. Tekrar denemek için Obsidian'ı yeniden başlat.",
  "notice.settingsBroken": "Atlas ayar dosyasını okuyamadı ve {path} konumuna taşıdı; ayarlar sıfırdan oluşturuldu.",
} satisfies Record<string, Message>;
