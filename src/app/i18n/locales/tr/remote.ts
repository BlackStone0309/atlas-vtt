import type { Message } from '../../types';

export const remote = {
  "remote.heading": "Stream Deck",
  "remote.plugin": "Stream Deck için Atlas eklentisi",
  "remote.pluginHint": "Elgato'nun Stream Deck uygulamasına veya Linux'ta OpenDeck'e yükle. Ardından aşağıdaki kontrol seçeneğini aç ve eşleştir.",
  "remote.pluginGet": "Eklentiyi edin",
  "remote.enable": "Atlas'ı Stream Deck ile yönet",
  "remote.enableHint": "Stream Deck Atlas eklentisinin veya bu bilgisayarda eşleştirdiğin başka bir programın atmosfer seslerini ve seviyelerini ayarlamasına, savaşı yönetmesine, haritayı sunmasına, görselleri göstermesine ve zar atmasına izin verir. Atlas yalnızca bu bilgisayarda (127.0.0.1, {port} numaralı bağlantı noktası) dinler; hiçbir veri dışarı çıkmaz.",
  "remote.paired": "Eşleştirilmiş denetleyici",
  "remote.pairedWith": "{client}, {date} tarihinde eşleştirildi.",
  "remote.notPaired": "Henüz yok. Atlas çalışırken Stream Deck'teki eklenti ayarlarında Atlas ile Eşleştir seçeneğine bas.",
  "remote.revoke": "İzni kaldır",
  "remote.revoked": "Stream Deck yeniden eşleştirilene kadar Atlas'ı yönetemez.",
  "remote.pairTitle": "{client} uygulamasının Atlas'ı yönetmesine izin verilsin mi?",
  "remote.pairMessage": "Bu bilgisayardaki bir program Atlas'ta atmosfer seslerini ve seviyelerini ayarlamak, savaşı yönetmek, haritayı sunmak, görselleri göstermek ve zar atmak için izin istiyor.",
  "remote.pairHint": "Yalnızca Stream Deck'te az önce Eşleştir düğmesine bastıysan izin ver. Ayarlar → Stream Deck bölümünden istediğin zaman izni kaldırabilirsin.",
  "remote.allow": "İzin ver",
  "remote.portTaken": "Atlas Stream Deck bağlantısını açamadı: {port} numaralı bağlantı noktası başka bir program tarafından kullanılıyor.",
  "remote.rollsShown": "Oyuncular artık zar atışlarını görüyor.",
  "remote.rollsHidden": "Zar atışların artık oyunculardan gizleniyor."
} satisfies Record<string, Message>;
