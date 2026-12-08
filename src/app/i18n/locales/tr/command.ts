import type { Message } from '../../types';

export const command = {
  "command.newStatblockTemplate": "Yeni istatistik bloğu şablonu…",
  "command.cleanUpMissingAssets": "Geçerli haritadaki eksik içerikleri temizle",
  "command.createTokenFromStatblock": "İstatistik bloğunun görselinden karakter simgesi oluştur",
  "command.dismissImageFromPlayerView": "Görseli oyuncu görünümünden kaldır",
  "command.displayImageOnPlayerView": "Görseli oyuncu görünümünde göster",
  "command.importStatblockTokens": "Fantasy Statblocks üzerinden karakter simgelerini içe aktar",
  "command.openAtlas": "Atlas VTT'yi aç",
  "command.openDashboard": "Kontrol panelini aç",
  "command.generateDungeon": "Zindan oluştur",
  "command.openPlayerWindow": "Oyuncu penceresini aç",
  "command.openSceneBrowser": "İçerik yöneticisini aç",
  "command.reportIssue": "Sorun bildir…",
  "command.sendMapToPlayerView": "Geçerli haritayı oyuncu görünümüne gönder",
  "command.showMapInPlayerWindow": "Geçerli haritayı yerel oyuncu penceresinde göster",
  "command.toggleDiceLog": "Oyun masası günlüğünü aç / kapat",
  "command.toggleInitiativeTracker": "İnisiyatif panelini aç / kapat",
  "command.toggleLootRoller": "Rastgele sonuç tablolarını aç / kapat",
  "command.viewChangelog": "Sürüm notlarını göster"
} satisfies Record<string, Message>;
