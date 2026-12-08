import type { Message } from '../../types';

export const assetGrid = {
  "assetGrid.selected": {"other": "{count} öğe seçildi"},
  "assetGrid.menuOf": "{name} seçenekleri",
  "assetGrid.statblockMissing": "İstatistik bloğu notu bulunamadı",
  "assetGrid.openStatblock": "İstatistik bloğunu aç",
  "assetGrid.collections": "Koleksiyonlar",
  "assetGrid.tokenCount": {"other": "{count} karakter simgesi"},
  "assetGrid.filtersActive": {"other": "Filtreler, {count} etkin"},
  "assetGrid.tagsOf": "{name} etiketleri",
  "assetGrid.results.scenes": {"other": "{count} sahne"},
  "assetGrid.results.maps": {"other": "{count} harita"},
  "assetGrid.results.encounters": {"other": "{count} karşılaşma"},
  "assetGrid.results.tokens": {"other": "{count} karakter simgesi"},
  "assetGrid.results.party": {"other": "{count} oyuncu karakteri"},
  "assetGrid.noResults.scenes": "Eşleşen sahne yok",
  "assetGrid.noResults.maps": "Eşleşen harita yok",
  "assetGrid.noResults.encounters": "Eşleşen karşılaşma yok",
  "assetGrid.noResults.tokens": "Eşleşen karakter simgesi yok",
  "assetGrid.noResults.party": "Eşleşen oyuncu karakteri yok",
} satisfies Record<string, Message>;
