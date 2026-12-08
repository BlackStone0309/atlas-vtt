import type { Message } from '../../types';

export const initRules = {
  "initRules.actEarlier": "Daha erken harekete geç",
  "initRules.actLater": "Daha geç harekete geç",
  "initRules.addSide": "Taraf ekle",
  "initRules.cardLabel": "Kart {card}",
  "initRules.cardsShort": {
    "one": "Bu katılımcılar için destede bir kart eksik. Aynı görsele sahip olanların kart paylaşmasına izin ver veya koleksiyonun inisiyatif ayarlarından desteye kart ekle.",
    "other": "Bu katılımcılar için destede {count} kart eksik. Aynı görsele sahip olanların kart paylaşmasına izin ver veya koleksiyonun inisiyatif ayarlarından desteye kart ekle."
  },
  "initRules.dealEachRound": "Her raunt yeniden kart dağıt",
  "initRules.dealEachRoundHint": "Kapalıysa kartlar çatışma başında ve sonradan katılanlara dağıtılır.",
  "initRules.deck": "Destedeki kartlar",
  "initRules.deckError": "{min} ile {max} arasında bir tam sayı gir.",
  "initRules.deckHint": "Kartlar 1'den başlayarak numaralandırılır. En düşük kart numarasına sahip katılımcı ilk hareket eder.",
  "initRules.fixedOrder": "Sabit sıra",
  "initRules.mode.cards": "Kartlar",
  "initRules.mode.cardsHint": "Her katılımcıya numaralı desteden bir kart dağıtılır. En düşük numara önce hareket eder. İki katılımcı kart menüsünden kartlarını takas edebilir.",
  "initRules.mode.sidesHint": "Taraflar topluca tur alır; aynı taraftakiler istedikleri sırada hareket eder.",
  "initRules.moveTo": "Şu tarafa geçir: {side}",
  "initRules.moveToSide": "Taraf değiştir",
  "initRules.noCard": "Henüz kart yok",
  "initRules.removeSide": "Tarafı kaldır",
  "initRules.rollOnce": "Çatışma başında bir kez zar at",
  "initRules.rollOnceHint": "Her taraf çatışma başında zar atar ve sırasını çatışma boyunca korur. Eşitlikte burada üstte listelenen taraf önce hareket eder.",
  "initRules.rollOrder": "Her raunt sıra için zar at",
  "initRules.rollOrderHint": "Her raunt başında taraflar zar atar. En yüksek sonucu alan önce, eşit sonuç alanlar aynı anda hareket eder.",
  "initRules.share": "Aynı görsele sahip olanlar kart paylaşsın",
  "initRules.shareHint": "Oyuncu tarafında olmayan ve aynı görsele sahip katılımcılar tek kartla hareket eder. Yeterli kart yoksa zaten kart paylaşırlar.",
  "initRules.sideName": "Tarafın adı",
  "initRules.sideNameError": "Her tarafa bir ad ver.",
  "initRules.sideOrder": "Taraf sırası",
  "initRules.sideRoll": "Tarafın zar atışı",
  "initRules.sidesOrder": "Harekete geçme sırasına göre.",
  "initRules.swapCard": "Kart takas et"
} satisfies Record<string, Message>;
