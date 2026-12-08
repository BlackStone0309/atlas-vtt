import type { Message } from '../../types';

export const names = {
  "names.invalidScene": "Sahne adlarında \\ / : * ? \" < > | # ^ [ veya ] kullanılamaz",
  "names.invalidCollection": "Koleksiyon adlarında \\ / : * ? \" < > | # ^ [ veya ] kullanılamaz",
  "names.collectionDot": "Koleksiyon adları nokta ile başlayamaz",
  "names.invalidFolder": "Klasör adlarında \\ / : * ? \" < > | # ^ [ veya ] kullanılamaz",
  "names.folderDot": "Klasör adları nokta ile başlayamaz",
  "names.enter": "Bir ad gir",
  "names.presetTaken": "Bu adda bir hazır ayar zaten var"
} satisfies Record<string, Message>;
