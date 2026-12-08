import type { Message } from '../../types';

export const vision = {
  "vision.range": "Görüş menzili",
  "vision.angle": "Görüş açısı (°)",
  "vision.unlimited": "Sınırsız",
  "vision.unlimitedSight": "Sınırsız görüş",
  "vision.allAround": "Her yöne bakış",
  "vision.angleHint": "Karakter simgesinin baktığı yöne göre belirlenir",
  "vision.withUnit": "{label} ({unit})",
  "vision.toggle": "Görüş",
  "vision.carriedLight": "Taşınan ışık",
  "vision.carryLight": "Işık taşı",
  "vision.defaultsIntro": "Yeni karakter simgeleri bu değerlerle başlar; görüş, simge için etkinleştirilene kadar kapalı kalır.",
  "vision.partyMember": "Görüş (grup üyesi)",
  "vision.partyMemberHint": "Oyuncular haritayı bu karakter simgesinin gözünden görür. Simgenin kendisi onlar için her zaman görünürdür.",
  "vision.carriesLight": "Işık taşır",
  "vision.carriesLightHint": "Meşale veya fener: ışığı karakter simgesiyle birlikte hareket eder.",
  "vision.noneFromStatblock": "Yok (istatistik bloğundan)",
  "vision.rangeFromStatblock": "{range} (istatistik bloğundan)",
} satisfies Record<string, Message>;
