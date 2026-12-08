import type { Message } from '../../types';

export const playerInit = {
  "playerInit.defeated": "Etkisiz hâle getirildi",
  "playerInit.delayed": "Ertelendi",
  "playerInit.more": {"other": "{count} katılımcı daha"},
  "playerInit.order": "İnisiyatif sırası",
  "playerInit.round": "Raunt {round}",
} satisfies Record<string, Message>;
