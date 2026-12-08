import type { Message } from '../../types';

export const rest = {
  "rest.buttons": "{name} — yenilenme",
  "rest.spendTitle": "{name}: ne kadar harcansın?",
  "rest.spendEach": "Her biri {each}",
  "rest.spendFewer": "{label} harcamasını bir azalt",
  "rest.spendMore": "{label} harcamasını bir artır",
  "rest.spendCount": "{n}/{max}",
  "rest.take": "Dinlen",
  "rest.cancel": "İptal",
  "rest.picked": "{n}/{max}",
  "rest.pickMissing": {
    "one": "Bir tane daha seç.",
    "other": "{count} tane daha seç."
  },
  "rest.actionFewer": "{name} kullanımını bir azalt",
  "rest.actionMore": "{name} kullanımını bir artır",
  "rest.for": "Şunun için",
  "rest.forNth": "Şunun için (#{n})",
  "rest.change": "{label}: {from} → {to}",
  "rest.changeRolled": "{label}: {from} → {to} ({rolls})",
  "rest.changeFor": "{name}: {change}",
  "rest.withPicks": "{button} ({picks})",
  "rest.done": "{button}: {changes}",
  "rest.nothing": "{button}: yenilenecek değer yok.",
  "rest.skipped": "Atlananlar: {list}",
  "rest.skipUnknown": "{label} (koleksiyonda yok)",
  "rest.skipStatic": "{label} (sabit değer)",
  "rest.skipNoValue": "{label} (açık sahnede veya oynanan macera serisinde kayıtlı değil)",
  "rest.skipNoToken": "{label} (açık haritada simgesi yok)",
  "rest.skipCounters": "{label} (sayaçları okunamadı)",
  "rest.skipMissingField": "{label} (istatistik bloğunda {field} alanı yok)",
  "rest.skipNotWhole": "{label} ({field} tam sayı değil)",
  "rest.skipLimits": "{label} (tek seferde atılamayacak kadar büyük)",
  "rest.skipLimitsField": "{label} ({field} zar atışının sınırını aşıyor)",
  "rest.skipSyntax": "{label} (zar ifadesi okunamadı)",
  "rest.skipRoll": "{label} (zar atılamadı)",
  "rest.skipAlly": "Burada olmayan bir karaktere ait seçenek",
  "rest.failed": "Dinlenme sonucu kaydedilemedi: {problem}",
  "rest.resetLabel": "{name} kullanım hakları hangi dinlenmede yenilenir?",
  "rest.resetNone": "Hiçbiri",
  "rest.lostWithTemplate": {
    "other": "Şu yenilenme işlemleri de kaldırılır: {list}."
  }
} satisfies Record<string, Message>;
