import type { Message } from '../../types';

export const armariumMusic = {
  "armariumMusic.shareTrack": "Armarium'da paylaş…",
  "armariumMusic.shareAlbum": "Albüm olarak paylaş…",
  "armariumMusic.kind.music-album": "Albüm",
  "armariumMusic.kind.music-track": "Parça",
  "armariumMusic.step": "Müzik",
  "armariumMusic.introAlbum": "Bu albüm Armarium'da kendi hesabın altında ayrı bir yayın olarak yer alacak.",
  "armariumMusic.introTrack": "Bu parça Armarium'da kendi hesabın altında ayrı bir yayın olarak yer alacak.",
  "armariumMusic.introUpdate": "Bu, yayınının sonraki sürümü. İçeriği yükleyenlere güncelleme sunulur.",
  "armariumMusic.listing": "Yayın",
  "armariumMusic.newListing": "Yeni yayın",
  "armariumMusic.nextVersionOf": "{name}, sürüm {version}",
  "armariumMusic.albumName": "Albüm",
  "armariumMusic.trackName": "Başlık",
  "armariumMusic.artist": "Sanatçı",
  "armariumMusic.optional": "İsteğe bağlı",
  "armariumMusic.coverHint": "Kare kapak görseli en iyi sonucu verir",
  "armariumMusic.noCoverHint": "Armarium bunun yerine bir kapak oluşturur",
  "armariumMusic.tracks": "Parçalar",
  "armariumMusic.trackCount": {
    "one": "{count} parça",
    "other": "{count} parça"
  },
  "armariumMusic.trackTitle": "{number}. parçanın başlığı",
  "armariumMusic.move": "Taşı",
  "armariumMusic.moveHint": "Sürükle veya Alt ile bir yön tuşuna bas",
  "armariumMusic.moveTrack": "{title} taşı",
  "armariumMusic.leaveOut": "Dahil etme",
  "armariumMusic.leaveOutTrack": "{title} dahil etme",
  "armariumMusic.state.reading": "Okunuyor",
  "armariumMusic.state.waiting": "Bekleniyor",
  "armariumMusic.state.converting": "Dönüştürülüyor: {percent}",
  "armariumMusic.state.refused": "Dahil edilmedi",
  "armariumMusic.refused.consent": "Klasörü henüz dönüştürülmemiş. Ses sayfasından Atlas'ın özgün dosyalarla ne yapacağını seç.",
  "armariumMusic.refused.gone": "Dosya artık yok",
  "armariumMusic.refused.read-failed": "Atlas dosyayı okuyamadı",
  "armariumMusic.leftOut": {
    "one": "Bu parça paylaşılamadığı için dahil edilmedi:",
    "other": "Bu {count} parça paylaşılamadığı için dahil edilmedi:"
  },
  "armariumMusic.leftOutLine": "{title}: {reason}",
  "armariumMusic.cut": "Bir albüm en fazla {max} parça içerir. İlk {max} parça dahil edilir.",
  "armariumMusic.preparing": "Hazırlanıyor…",
  "armariumMusic.problem.missing": "Önce bu alanı doldur.",
  "armariumMusic.problem.too-long": "En fazla {count} karakter kullan.",
  "armariumMusic.problem.one-line": "Tek satırda yaz.",
  "armariumMusic.problem.too-few.music-album": "Bir albümde paylaşılabilir en az iki parça olmalı.",
  "armariumMusic.problem.too-few.music-track": "Bu parça paylaşılamaz.",
  "armariumMusic.problem.tooShort": {
    "one": "{titles} bir saniyeden kısa sürüyor. Bir parça en az bir saniye olmalı.",
    "other": "{titles} bir saniyeden kısa sürüyor. Her parça en az bir saniye olmalı."
  },
  "armariumMusic.problem.track-too-long": "Bir parça en fazla iki saat sürebilir.",
  "armariumMusic.problem.album-too-long": "Bir albüm en fazla on saat sürebilir.",
  "armariumMusic.problem.title": "Parça {number}: {problem}",
  "armariumMusic.rejected": "Otomatik denetimler bu müziği reddetti. Henüz bir insan incelemedi. Bir bulgunun hatalı olduğunu düşünüyorsan support@atlas-vtt.dev adresine yaz; ekipten biri inceleyecektir.",
  "armariumMusic.fixThenShare": "Denetim bulgularında belirtilen sorunları gider, ardından paylaşımı baştan başlat.",
  "armariumMusic.declarationMissing": "Bu müziği paylaşma hakkın olduğunu onayla.",
  "armariumMusic.packFailed.cover": "Atlas kapak görselini okuyamadı. Geri dönüp aynı veya başka bir görsel seç.",
  "armariumMusic.packFailed.track": "Atlas {title} parçasını okuyamadı. Tekrar dene.",
  "armariumMusic.packFailed.other": "Atlas müziği paketleyemedi. Tekrar dene.",
  "armariumMusic.stage.images": "Parçalar ve kapak",
  "armariumMusic.listingIntro": "Ad, sanatçı ve sürüm müzik bilgilerinden alınır; içerik türü müziktir. Burada seçtiklerin Armarium sayfasında görünür.",
  "armariumMusic.pick.title.music-album": "Albüm paylaş",
  "armariumMusic.pick.title.music-track": "Parça paylaş",
  "armariumMusic.pick.albums": "Albümler",
  "armariumMusic.pick.albumsHint": "Müziklerindeki her etiket bir albüm olarak kullanılır.",
  "armariumMusic.pick.tracks": "Parçalar",
  "armariumMusic.pick.tracksHint": "İstersen albümü oluşturacak parçaları işaretle.",
  "armariumMusic.pick.search": "Müziklerinde ara",
  "armariumMusic.pick.noMatch": "Eşleşen parça yok.",
  "armariumMusic.pick.loading": "Müziklerin okunuyor",
  "armariumMusic.pick.empty": "Müzik klasöründe henüz parça yok. Ses sayfasından müzik ekle.",
  "armariumMusic.pick.notLinked": "Önce Ses sayfasından bir müzik klasörü bağla.",
  "armariumMusic.pick.shareSelected": {
    "one": "{count} parça paylaş",
    "other": "{count} parça paylaş"
  },
  "armariumMusic.review.label": "{name} müziklerine ekle",
  "armariumMusic.review.eyebrow": "Müzik ekle",
  "armariumMusic.review.eyebrowUpdate": "Müziği güncelle",
  "armariumMusic.review.new": "Çalmaya hazır biçimde müzik klasörüne eklenir.",
  "armariumMusic.review.update": "Kopyan {from} sürümünden {version} sürümüne güncellenir.",
  "armariumMusic.review.replaced": {
    "one": "{count} parça değiştirildi",
    "other": "{count} parça değiştirildi"
  },
  "armariumMusic.review.renamed": {
    "one": "{count} parça yeniden adlandırıldı",
    "other": "{count} parça yeniden adlandırıldı"
  },
  "armariumMusic.review.unchanged": {
    "one": "{count} parça olduğu gibi kalır",
    "other": "{count} parça olduğu gibi kalır"
  },
  "armariumMusic.review.added": {
    "one": "{count} parça eklendi",
    "other": "{count} parça eklendi"
  },
  "armariumMusic.review.removed": {
    "one": "{count} parça kaldırıldı",
    "other": "{count} parça kaldırıldı"
  },
  "armariumMusic.review.kept": {
    "one": "{count} parçayı değiştirmişsin; mevcut parça korunur ve yenisi yanına eklenir.",
    "other": "{count} parçayı değiştirmişsin; mevcut parçalar korunur ve yenileri yanlarına eklenir."
  },
  "armariumMusic.review.same": "Bu sürüm zaten müzik klasöründe var.",
  "armariumMusic.review.where": "Kurulum konumu",
  "armariumMusic.review.install": "Yükle",
  "armariumMusic.review.update.action": "Güncelle",
  "armariumMusic.done.addedTitle": "Müziklerine eklendi",
  "armariumMusic.done.updatedTitle": "Müzik güncellendi",
  "armariumMusic.done.added": "{name} v{version} müzik klasöründe.",
  "armariumMusic.done.updated": "{name}, v{version} sürümüne güncellendi.",
  "armariumMusic.done.same": "{name} v{version} zaten müzik klasöründeydi.",
  "armariumMusic.done.show": "Ses sayfasında göster",
  "armariumMusic.done.putBack": {
    "one": "Eski {files} dosyası çöp kutusuna taşınamadı. Kendin silebilmen için müzik klasörüne geri kondu.",
    "other": "Eski {files} dosyaları çöp kutusuna taşınamadı. Kendin silebilmen için müzik klasörüne geri kondu."
  },
  "armariumMusic.notCopies": "Atlas {title} parçasını mevcut biçimiyle oynatamıyor; hiçbir şey yüklenmedi.",
  "armariumMusic.verifyFailed": "{title} yazıldığı biçimiyle geri okunamadı",
  "armariumMusic.notHere": "Bu cihazda müzik klasörü bağlı değil. Önce Ses sayfasından bağla.",
  "armariumMusic.changedSinceReview": "İncelemeden sonra müzik klasörün değişti. Güncel etkilerini görmek için yüklemeyi yeniden başlat.",
  "armariumMusic.installFailed": "Müzik yüklenemedi: {reason}. Hiçbir dosya saklanmadı.",
  "armariumMusic.stillReading": "Atlas hâlâ müzik klasörünü okuyor. Biraz sonra tekrar dene.",
  "armariumMusic.noTrash": "Bu güncelleme dosyaları değiştiriyor veya kaldırıyor ancak müzik klasöründe bunları saklayacak çöp kutusu yok. Hiçbir şey değiştirilmedi.",
  "armariumMusic.listingsFailed": "Müzik yayınların okunamadı. Devam edersen bu içerik yeni bir yayın olarak paylaşılır.",
  "armariumMusic.listingsRetry": "Tekrar dene",
  "armariumMusic.tooLarge": "Bu müzik Armarium sınırını aşıyor (dosya başına 256 MB, toplam 2 GB). Hiçbir şey yüklenmedi."
} satisfies Record<string, Message>;
