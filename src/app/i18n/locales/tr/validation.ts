import type { Message } from '../../types';

export const validation = {
  "validation.mapBackground": "Harita arka planı",
  "validation.missing": "Eksik içerikler bulundu:",
  "validation.tokenImages": {"other": "{count} karakter simgesi görseli"},
  "validation.backgrounds": {"other": "{count} harita arka planı"},
  "validation.roof": "Çatı",
  "validation.roofs": {"other": "{count} çatı görseli"},
  "validation.placeholders": "Eksik içeriklerin yerine geçici göstergeler kullanılacak.",
} satisfies Record<string, Message>;
