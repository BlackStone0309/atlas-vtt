import type { Message } from '../../types';

export const vaultImages = {
  "vaultImages.source": "Kasadan seç…",
  "vaultImages.hint": "Kasanda bulunan görselleri yüklenen görsellerle aynı önizleme kartlarına ekle. Dosyaların yerinde kalır.",
  "vaultImages.intro.token": "Karakter simgesi oluşturmak için kasandan görseller seç. Önizleme kartlarında kırpabilir, çerçeve ekleyebilir ve adlandırabilirsin.",
  "vaultImages.intro.map": "Harita oluşturmak için kasandan görseller seç. Önizleme kartlarında adlandır.",
  "vaultImages.list": "Kasa görselleri",
  "vaultImages.search": "Kasa görsellerinde ara",
  "vaultImages.searchPlaceholder": "Görsel veya klasör ara…",
  "vaultImages.selected": "{count} seçildi",
  "vaultImages.select": "{name} öğesini seç",
  "vaultImages.added": "Eklendi",
  "vaultImages.noMatch": "Aramana uyan görsel yok.",
  "vaultImages.noneFound": "Kasanda Atlas klasörü dışında görsel yok.",
  "vaultImages.gone": "{path} artık mevcut değil.",
  "vaultImages.loadFailed": "Görseller yüklenemedi."
} satisfies Record<string, Message>;
