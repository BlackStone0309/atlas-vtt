import type { Message } from '../../types';

export const account = {
  "account.heading": "Atlas hesabı",
  "account.name": "Hesap",
  "account.signIn": "Oturum aç",
  "account.signOut": "Oturumu kapat",
  "account.openAgain": "Sayfayı yeniden aç",
  "account.openPage": "Hesap sayfasını aç",
  "account.signedOut": "İsteğe bağlıdır. Armarium'da koleksiyon paylaşmak ve çevrim içi oyun masası açmak için oturum aç.",
  "account.signedOutWithNotice": "{notice} Armarium'da koleksiyon paylaşmak ve çevrim içi oyun masası açmak için oturum aç.",
  "account.opening": "Tarayıcın açılıyor…",
  "account.approve": "Tarayıcında oturum açma işlemini onayla. Kodun: {code}.",
  "account.checking": "Oturum açıldı. Hesabın kontrol ediliyor…",
  "account.signedInAs": "{account} hesabıyla oturum açıldı.",
  "account.signedInUnreachable": "Oturum açıldı. Atlas şu anda hesabına erişemiyor.",
  "account.unavailable": "Güvenli oturum açma için Obsidian {version} veya daha yeni bir sürüm gerekli.",
  "account.timedOut": "Oturum açma isteğinin süresi doldu.",
  "account.declined": "Oturum açma isteği reddedildi.",
  "account.unreachable": "Atlas şu anda oturum açma hizmetine erişemiyor.",
  "account.serverSignedOut": "Atlas hesabındaki oturumun kapatıldı.",
  "account.noStorage": "Obsidian, güvenli depolama kullanılamadığı için bu cihazda oturum bilgilerini saklayamıyor.",
} satisfies Record<string, Message>;
