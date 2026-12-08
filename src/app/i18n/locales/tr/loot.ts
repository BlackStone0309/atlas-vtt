import type { Message } from '../../types';

export const loot = {
  "loot.card.openNote": "{name} notunu aç",
  "loot.close": "Rastgele sonuç tablolarını kapat",
  "loot.closeWindow": "Ganimet penceresini kapat",
  "loot.count": "Kaç sonuç çekilsin?",
  "loot.draws": {
    "other": "Her birine eşit şans vererek {count} eşya arasından {items} tane çeker."
  },
  "loot.empty.basesOff": "Bases eklentisi devre dışı",
  "loot.empty.basesOffBody": "Koleksiyonun ganimet veri tabloları Obsidian Bases ile okunur. Obsidian ayarlarında Bases çekirdek eklentisini etkinleştirip Obsidian'ı yeniden yükle.",
  "loot.empty.noCollection": "Bu harita bir koleksiyona ait değil",
  "loot.empty.noCollectionBody": "Rastgele sonuç tabloları koleksiyonlara aittir. Tablolarında zar atmak için haritayı bir koleksiyona taşı.",
  "loot.fewer": "Daha az sonuç çek",
  "loot.give.all": "Tüm oyuncular",
  "loot.give.copies": "{count} × {item}",
  "loot.give.done": "{item}, {name} adlı oyuncuya verildi",
  "loot.give.doneAll": {
    "other": "{item}, {count} oyuncuya verildi"
  },
  "loot.give.failed": "{item}, {name} adlı oyuncuya verilemedi",
  "loot.give.failedAll": "{item} kimseye verilemedi",
  "loot.give.fewer": "Daha az ver",
  "loot.give.label": "Oyuncuya ver",
  "loot.give.more": "Daha fazla ver",
  "loot.give.noCharacter": "Karakter yok",
  "loot.give.quantity": "Adet",
  "loot.history.empty": "Bu koleksiyonun tüm haritalarındaki atışlar burada saklanır",
  "loot.history.remove": "Bu atışı kaldır",
  "loot.items": {
    "other": "{count} eşya"
  },
  "loot.more": "Daha fazla sonuç çek",
  "loot.noteGone": "{name} notu artık mevcut değil",
  "loot.nothingToRoll": "Çekilecek eşya olması için bir görünümü işaretle veya bir nadirlik derecesini yeniden etkinleştir.",
  "loot.openFailed": "Not açılamadı",
  "loot.panel": "Rastgele sonuç tabloları",
  "loot.rarities": "Atışa dahil edilecek nadirlikler",
  "loot.rarity.common": "Yaygın",
  "loot.rarity.epic": "Destansı",
  "loot.rarity.legendary": "Efsanevi",
  "loot.rarity.rare": "Nadir",
  "loot.rarity.uncommon": "Yaygın olmayan",
  "loot.rarityMenu.all": "Tüm nadirlikler",
  "loot.rarityMenu.none": "Hiçbir nadirlik",
  "loot.rarityMenu.some": "{total} nadirliğin {on} tanesi",
  "loot.rarityOff": {
    "other": "{rarity} kategorisindeki {count} eşya atış dışında bırakıldı. Yeniden dahil etmek için tıkla."
  },
  "loot.rarityOn": {
    "other": "İşaretli görünümlerde {rarity} kategorisinde {count} eşya var. Atış dışında bırakmak için tıkla."
  },
  "loot.received": "Alınan ganimet",
  "loot.results.empty": "Atış sonuçları burada görünür",
  "loot.roll": "Ganimet için zar at",
  "loot.tabs.clear": "Geçmişi temizle",
  "loot.tabs.clearHint": "Bu koleksiyonun bütün haritalarındaki tüm atışları kaldırır.",
  "loot.tabs.history": "Geçmiş",
  "loot.tabs.historyHint": "Bu koleksiyonun tüm haritalarındaki bütün atışlar.",
  "loot.tabs.latest": "Son atış",
  "loot.tabs.latestHint": "Bu haritadaki son atış.",
  "loot.tabs.list": "Atışlar",
  "loot.tree.all": "Tümü",
  "loot.tree.none": "Hiçbiri",
  "loot.tree.tickAll": "Bu veri tabanının tüm görünümlerini işaretle.",
  "loot.tree.untickAll": "Bu veri tabanının tüm görünüm işaretlerini kaldır.",
  "loot.openPlayerView": "Ganimeti oyunculara göstermek için oyuncu görünümünü aç.",
  "loot.openPlayerView.mobile": "Ganimeti oyunculara göstermek için çevrim içi masa başlat.",
  "loot.query.note": "Atlas, ganimet atışları için bu görünümü okur. Burada zar atmak için bir haritada ganimet aracını aç.",
  "loot.query.name": "Atlas ganimetleri",
  "loot.unreadable": "Okunamadı"
} satisfies Record<string, Message>;
