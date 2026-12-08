import type { Message } from '../../types';

export const changelog = {
  "changelog.notBundled": "Bu sürümün notları henüz pakete eklenmemiş.",
  "changelog.previous": "Önceki sürümler",
  "changelog.beta": "Beta",
  "changelog.new": "Yeni",
  "changelog.community": "Discord'daki Atlas topluluğuna katıl",
  "changelog.website": "Atlas internet sitesi",
  "changelog.patreon": "Atlas'ı Patreon'da destekle",
  "changelog.formatFailed": "Biçimlendirme yüklenemedi. Sürüm notları aşağıda gösteriliyor.",
} satisfies Record<string, Message>;
