import type { Message } from '../../types';

export const itemBundle = {
  "itemBundle.notItem": "Bu dosya Atlas'tan dışa aktarılmış bir dosya değil.",
  "itemBundle.tooNew": "Bu dosya Atlas'ın daha yeni bir sürümünden dışa aktarılmış. İçe aktarmak için Atlas'ı güncelle.",
  "itemBundle.damaged": "Bu dosya hasarlı.",
  "itemBundle.unsafe": "Bu dosya Atlas'ın yazmayacağı bir dosya içeriyor: {path}",
  "itemBundle.builtIn": "Atlas'ın yerleşik içeriği zaten her kasada bulunur, bu nedenle paylaşılmaz.",
  "itemBundle.missing": "Bu öğe artık kasanda yok.",
  "itemBundle.unreadable": "Bu şablon okunamadı.",
  "itemBundle.exported": "{name}, {file} olarak kaydedildi.",
  "itemBundle.exportFailed": "Dışa aktarma başarısız: {reason}"
} satisfies Record<string, Message>;
