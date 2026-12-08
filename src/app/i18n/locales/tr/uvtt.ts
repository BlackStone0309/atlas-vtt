import type { Message } from '../../types';

export const uvtt = {
  "uvtt.importing": "{file} içe aktarılıyor…",
  "uvtt.couldNot": "{file} içe aktarılamadı. {problem}",
  "uvtt.notMaps": {"other": "{files}, Atlas'ın içe aktarabileceği harita biçiminde değil. Bir .dd2vtt, .uvtt veya .df2vtt dosyası ya da WebM veya MP4 video sürükleyip bırak."},
  "uvtt.notMaps.touch": {"other": "{files}, Atlas'ın içe aktarabileceği harita biçiminde değil. Bir .dd2vtt, .uvtt veya .df2vtt dosyası ya da WebM veya MP4 video seç."},
  "uvtt.openFailed": "“{name}” açılamadı. Sahneler sekmesinde bulunuyor.",
  "uvtt.collectionGone": "Koleksiyon artık mevcut değil. Başka bir koleksiyon seçip yeniden dene.",
} satisfies Record<string, Message>;
