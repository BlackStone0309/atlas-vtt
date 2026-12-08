import type { Message } from '../../types';

export const count = {
  "count.assets": {"other": "{count} içerik"},
  "count.encounters": {"other": "{count} karşılaşma"},
  "count.files": {"other": "{count} dosya"},
  "count.items": {"other": "{count} öğe"},
  "count.maps": {"other": "{count} harita"},
  "count.scenes": {"other": "{count} sahne"},
  "count.tokens": {"other": "{count} karakter simgesi"},
} satisfies Record<string, Message>;
