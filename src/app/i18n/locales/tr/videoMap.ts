import type { Message } from '../../types';

export const videoMap = {
  "videoMap.tooLarge": "Video, hareketli haritalar için geçerli {size} boyut sınırını aşıyor.",
  "videoMap.unplayable": "Video burada oynatılamıyor. Hareketli haritalar için WebM (VP8 veya VP9) ya da MP4 (H.264) gerekli.",
  "videoMap.tokenTooLarge": "Dosya, hareketli karakter simgesi görselleri için geçerli {size} boyut sınırını aşıyor.",
  "videoMap.tokenUnplayable": "Video burada oynatılamıyor. Karakter simgesi videoları için WebM (VP8 veya VP9) ya da MP4 (H.264) gerekli.",
} satisfies Record<string, Message>;
