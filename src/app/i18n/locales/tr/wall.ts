import type { Message } from '../../types';

export const wall = {
  "wall.placeDoor": "Kapı yerleştir",
  "wall.placeSecretDoor": "Gizli kapı yerleştir",
  "wall.direction": "Işığın geçiş yönü",
  "wall.blockBoth": "İki taraftan da engelle",
  "wall.allowLeft": "Soldan geçişe izin ver",
  "wall.allowRight": "Sağdan geçişe izin ver",
  "wall.deleteMany": {"other": "Sil ({count} duvar)"},
  "wall.openDoor": "Kapıyı aç",
  "wall.closeDoor": "Kapıyı kapat",
  "wall.lockDoor": "Kapıyı kilitle",
  "wall.unlockDoor": "Kapının kilidini aç",
  "wall.removeDoor": "Kapıyı kaldır",
  "wall.addPoint": "Nokta ekle",
  "wall.removePoint": "Noktayı kaldır",
  "wall.blocks": "Engelledikleri",
  "wall.blocksBoth": "Görüş ve ışık",
  "wall.blocksSight": "Yalnızca görüş",
  "wall.blocksLight": "Yalnızca ışık",
  "wall.limited": "Sınırlı (ilk engelin arkası görülür)",
  "wall.deleteOne": "Bu duvarı sil",
} satisfies Record<string, Message>;
