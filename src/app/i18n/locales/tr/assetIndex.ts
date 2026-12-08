import type { Message } from '../../types';

export const assetIndex = {
  "index.unreadable": "Atlas VTT içerik dizinini ({path}) okuyamadı ve dosyayı olduğu gibi bıraktı. Tekrar denemek için Obsidian'ı yeniden başlat.",
  "index.rebuilding": "Atlas VTT içerik dizinini okuyamadı; koleksiyon dosyalarından yeniden oluşturuyor. Okunamayan dosya {path} adıyla saklandı.",
  "index.folderMoved": "Atlas klasörü “{path}” konumuna taşınmış. Atlas, kütüphanesini yalnızca kasanın ana dizinindeki “{folder}” klasöründe bulur. Klasörü oraya geri taşıdığında haritaların, sahnelerin ve karakter simgelerin yeniden görünür.",
} satisfies Record<string, Message>;
