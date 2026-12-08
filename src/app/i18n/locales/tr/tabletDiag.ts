import type { Message } from '../../types';

export const tabletDiag = {
  "tabletDiag.command": "Tablet tanılaması",
  "tabletDiag.title": "Tablet tanılaması",
  "tabletDiag.intro": "Cihazın Atlas'a bildirdiği bilgiler. Bir hata kaydına veya geliştiricilere göndereceğin mesaja kopyalayabilirsin. Kasandaki hiçbir dosya, klasör veya notun adını içermez.",
  "tabletDiag.collecting": "Cihaz bilgileri alınıyor…",
  "tabletDiag.keyboardField": "Klavyeyi denemek için buraya dokun",
  "tabletDiag.testSound": "Sesi dene",
  "tabletDiag.runMemoryTest": "Bellek testini çalıştır",
  "tabletDiag.memoryWarning": "Bellek testi aşamalı olarak 1,5 GB'a kadar bellek kullanır. Test sırasında Obsidian yeniden yüklenebilir; ne kadar ilerlediğini görmek için bu pencereyi yeniden aç.",
  "tabletDiag.copied": "Rapor kopyalandı.",
  "tabletDiag.copyFailed": "Rapor kopyalanamadı. Metni seçip elle kopyala."
} satisfies Record<string, Message>;
