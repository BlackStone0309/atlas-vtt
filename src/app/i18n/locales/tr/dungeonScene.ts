import type { Message } from '../../types';

export const dungeonScene = {
  "dungeonScene.floor": "{letter} Katı",
  "dungeonScene.cellar": "Mahzen",
  "dungeonScene.mapName": "{scene}, {floor}",
  "dungeonScene.heading": "{key} · {role}",
  "dungeonScene.bossRoom": "Boss odası",
  "dungeonScene.stage.entrance": "Giriş ve muhafız",
  "dungeonScene.stage.puzzle": "Bulmaca veya rol yapma",
  "dungeonScene.stage.setback": "Tuzak veya aksilik",
  "dungeonScene.stage.climax": "Doruk noktası",
  "dungeonScene.stage.reward": "Ödül veya keşif",
  "dungeonScene.direction.north": "kuzey",
  "dungeonScene.direction.east": "doğu",
  "dungeonScene.direction.south": "güney",
  "dungeonScene.direction.west": "batı",
  "dungeonScene.exits": "Çıkışlar: {list}.",
  "dungeonScene.exit.door": {
    "one": "{direction} yönünde bir kapı",
    "other": "{direction} yönünde {count} kapı"
  },
  "dungeonScene.exit.opening": {
    "one": "{direction} yönünde bir açıklık",
    "other": "{direction} yönünde {count} açıklık"
  },
  "dungeonScene.exit.secret": {
    "one": "{direction} yönünde bir gizli kapı",
    "other": "{direction} yönünde {count} gizli kapı"
  },
  "dungeonScene.exit.stepsUp": {
    "one": "{direction} yönünde yukarı çıkan merdiven",
    "other": "{direction} yönünde yukarı çıkan {count} merdiven"
  },
  "dungeonScene.exit.stepsDown": {
    "one": "{direction} yönünde aşağı inen merdiven",
    "other": "{direction} yönünde aşağı inen {count} merdiven"
  },
  "dungeonScene.exit.narrows": {
    "one": "{direction} yönünde bir dar geçit",
    "other": "{direction} yönünde {count} dar geçit"
  },
  "dungeonScene.exit.crawl": {
    "one": "{direction} yönünde sürünerek geçilen gizli bir geçit",
    "other": "{direction} yönünde sürünerek geçilen {count} gizli geçit"
  },
  "dungeonScene.exit.screeUp": {
    "one": "{direction} yönünde yukarı çıkan taşlı yamaç",
    "other": "{direction} yönünde yukarı çıkan {count} taşlı yamaç"
  },
  "dungeonScene.exit.screeDown": {
    "one": "{direction} yönünde aşağı inen taşlı yamaç",
    "other": "{direction} yönünde aşağı inen {count} taşlı yamaç"
  },
  "dungeonScene.exit.lowCrawl": {
    "one": "{direction} yönünde sürünerek geçilen bir yol",
    "other": "{direction} yönünde sürünerek geçilen {count} yol"
  },
  "dungeonScene.exit.squeeze": {
    "one": "{direction} yönünde sıkışarak geçilen bir yarık",
    "other": "{direction} yönünde sıkışarak geçilen {count} yarık"
  },
  "dungeonScene.exit.letterbox": {
    "one": "{direction} yönünde yatay dar bir yarık",
    "other": "{direction} yönünde {count} yatay dar yarık"
  },
  "dungeonScene.exit.sump": {
    "one": "{direction} yönünde bir su altı geçidi",
    "other": "{direction} yönünde {count} su altı geçidi"
  },
  "dungeonScene.exit.traverse": {
    "one": "{direction} yönünde bir yamaç geçişi",
    "other": "{direction} yönünde {count} yamaç geçişi"
  },
  "dungeonScene.exit.breakdown": {
    "one": "{direction} yönünde kayalar arasından geçen bir yol",
    "other": "{direction} yönünde kayalar arasından geçen {count} yol"
  },
  "dungeonScene.exit.climbUp": {
    "one": "{direction} yönünde {depth} ft yukarı tırmanış",
    "other": "{direction} yönünde {depth} ft yüksekliğinde {count} tırmanış yolu"
  },
  "dungeonScene.exit.climbDown": {
    "one": "{direction} yönünde {depth} ft aşağı iniş",
    "other": "{direction} yönünde {depth} ft derinliğinde {count} iniş yolu"
  },
  "dungeonScene.onlyWay.crawl": "İlerlemek için tek yol sürünerek geçmek.",
  "dungeonScene.onlyWay.squeeze": "İlerlemek için tek yol dar yarıktan sıkışarak geçmek.",
  "dungeonScene.onlyWay.letterbox": "İlerlemek için tek yol yatay dar yarıktan geçmek.",
  "dungeonScene.entrance.door": "{direction} yönündeki bir kapı dışarı açılıyor.",
  "dungeonScene.entrance.opening": "{direction} yönündeki bir açıklık dışarı açılıyor.",
  "dungeonScene.entrance.secret": "{direction} yönündeki gizli kapı dışarı açılıyor.",
  "dungeonScene.entrance.steps": "{direction} yönündeki merdiven dışarı çıkıyor.",
  "dungeonScene.entrance.cave": "Mağara {direction} yönünde dışarı açılıyor.",
  "dungeonScene.stairsDown": "Merdivenler {floor} katına iniyor.",
  "dungeonScene.stairsUp": "Merdivenler {floor} katına çıkıyor.",
  "dungeonScene.pitchDown": "Dikey bir geçit {depth} ft aşağıdaki {floor} katına iniyor.",
  "dungeonScene.screeDown": "Taşlı bir yamaç {floor} katına iniyor.",
  "dungeonScene.screeUp": "Taşlı bir yamaç {floor} katına çıkıyor.",
  "dungeonScene.avensUp": {
    "one": "Bir mağara bacası {floor} katına çıkıyor.",
    "other": "{count} mağara bacası {floor} katına çıkıyor."
  },
  "dungeonScene.avenDark": {
    "one": "Bir mağara bacası yukarıdaki karanlığa uzanıyor.",
    "other": "{count} mağara bacası yukarıdaki karanlığa uzanıyor."
  },
  "dungeonScene.shaftDark": {
    "one": "Bir dikey kuyu aşağıdaki karanlığa uzanıyor.",
    "other": "{count} dikey kuyu aşağıdaki karanlığa uzanıyor."
  },
  "dungeonScene.rise.avenDark": {
    "one": "Bir mağara bacası {depth} ft yukarıdaki karanlığa uzanıyor.",
    "other": "{count} mağara bacası {depth} ft yukarıdaki karanlığa uzanıyor."
  },
  "dungeonScene.rise.avenToFloor": {
    "one": "Bir mağara bacası {depth} ft yukarıdaki {floor} katına çıkıyor.",
    "other": "{count} mağara bacası {depth} ft yukarıdaki {floor} katına çıkıyor."
  },
  "dungeonScene.rise.chimneyDark": {
    "one": "Bir baca geçidi {depth} ft yukarıdaki karanlığa uzanıyor.",
    "other": "{count} baca geçidi {depth} ft yukarıdaki karanlığa uzanıyor."
  },
  "dungeonScene.rise.chimneyToFloor": {
    "one": "Bir baca geçidi {depth} ft yukarıdaki {floor} katına çıkıyor.",
    "other": "{count} baca geçidi {depth} ft yukarıdaki {floor} katına çıkıyor."
  },
  "dungeonScene.rise.squeezeDark": {
    "one": "Dar bir dikey geçit {depth} ft yukarıdaki karanlığa uzanıyor.",
    "other": "{count} dar dikey geçit {depth} ft yukarıdaki karanlığa uzanıyor."
  },
  "dungeonScene.rise.squeezeToFloor": {
    "one": "Dar bir dikey geçit {depth} ft yukarıdaki {floor} katına çıkıyor.",
    "other": "{count} dar dikey geçit {depth} ft yukarıdaki {floor} katına çıkıyor."
  },
  "dungeonScene.drop.shaftDark": {
    "one": "Bir dikey kuyu {depth} ft aşağıdaki karanlığa uzanıyor.",
    "other": "{count} dikey kuyu {depth} ft aşağıdaki karanlığa uzanıyor."
  },
  "dungeonScene.drop.shaftToFloor": {
    "one": "Bir dikey kuyu {depth} ft aşağıdaki {floor} katına iniyor.",
    "other": "{count} dikey kuyu {depth} ft aşağıdaki {floor} katına iniyor."
  },
  "dungeonScene.drop.chimneyDark": {
    "one": "Bir baca geçidi {depth} ft aşağıdaki karanlığa uzanıyor.",
    "other": "{count} baca geçidi {depth} ft aşağıdaki karanlığa uzanıyor."
  },
  "dungeonScene.drop.chimneyToFloor": {
    "one": "Bir baca geçidi {depth} ft aşağıdaki {floor} katına iniyor.",
    "other": "{count} baca geçidi {depth} ft aşağıdaki {floor} katına iniyor."
  },
  "dungeonScene.drop.squeezeDark": {
    "one": "Dar bir dikey geçit {depth} ft aşağıdaki karanlığa uzanıyor.",
    "other": "{count} dar dikey geçit {depth} ft aşağıdaki karanlığa uzanıyor."
  },
  "dungeonScene.drop.squeezeToFloor": {
    "one": "Dar bir dikey geçit {depth} ft aşağıdaki {floor} katına iniyor.",
    "other": "{count} dar dikey geçit {depth} ft aşağıdaki {floor} katına iniyor."
  },
  "dungeonScene.character": "{always}; {never}.",
  "dungeonScene.formationLine": "{formation} {character}",
  "dungeonScene.formation.limestone": "Bu mağaraları su aşındırarak oluşturmuş.",
  "dungeonScene.formation.lavaTube": "Bu tünellerden bir zamanlar erimiş kaya akmış, ardından çekilmiş.",
  "dungeonScene.formation.underdark": "Bu mağaralar yerin derinliklerindeki uçsuz bucaksız salonlara kadar uzanıyor.",
  "dungeonScene.formation.fault": "Bir fay hattı kayaları yararak bu mağaraları açmış.",
  "dungeonScene.formation.sulphuric": "Çürümenin aşındırıcı etkisi mağaraları yukarı doğru genişletmiş.",
  "dungeonScene.formation.fungal": "Mantarlar kayaları yararak bu mağaraları genişletmiş.",
  "dungeonScene.formation.burrow": "Devasa bir şey bu tüneli kazmış.",
  "dungeonScene.character.always.curvesBack": "Geçitler kıvrılıp geriye doğru dönüyor",
  "dungeonScene.character.always.narrowsThenOpens": "Geçitler önce daracık yarıklara dönüşüyor, sonra yeniden genişliyor",
  "dungeonScene.character.always.lowRoofs": "Her geçidin tavanı alçak",
  "dungeonScene.character.always.maximumSize": "Mağaralar kayanın izin verdiği kadar geniş",
  "dungeonScene.character.always.shiftingScale": "Dar oyuklar doğrudan devasa salonlara açılıyor",
  "dungeonScene.character.always.floorExits": "Devam eden geçitler zemindeki deliklerden aşağı iniyor",
  "dungeonScene.character.always.roofExits": "Devam eden geçitler tavandaki deliklerden yukarı çıkıyor",
  "dungeonScene.character.always.stillPools": "Zemindeki her çukurda durgun su birikmiş",
  "dungeonScene.character.always.balancedBoulders": "Salonlarda ve geçitlerde iri kaya yığınları var",
  "dungeonScene.character.always.flowstoneCrust": "Duvarlar akmataş tabakasıyla kaplı",
  "dungeonScene.character.always.cracksEverywhere": "Her mağaranın kayasında çatlaklar var",
  "dungeonScene.character.always.endlessDrips": "Her tavandan su damlıyor",
  "dungeonScene.character.always.upAndDown": "Zemin, gevşek taşlarla kaplı eğimlerle yükselip alçalıyor",
  "dungeonScene.character.always.blockedWays": "Birçok geçit kaya çökmeleriyle tıkanmış",
  "dungeonScene.character.never.deadPassages": "geçitler dönüp birbirine bağlanıyor",
  "dungeonScene.character.never.standingRoom": "ana yol dışında hiçbir geçitte ayakta durulabilecek kadar yer yok",
  "dungeonScene.character.never.regularCaves": "hiçbir mağara yanındakiyle aynı büyüklükte değil",
  "dungeonScene.character.never.calmWater": "hiçbir dere düz akmıyor, her biri bir mağaradan diğerine dökülüyor",
  "dungeonScene.character.never.slopedWalls": "katları birbirine bağlayan yamaç yok, yalnızca dik inişler var",
  "dungeonScene.character.never.plainWalk": "ana yol dışındaki hiçbir geçitte yürümek kolay değil",
  "dungeonScene.contents": "Odada bulunanlar: {list}.",
  "dungeonScene.colonnade": "bir sütun dizisi",
  "dungeonScene.columns": {
    "one": "bir sütun",
    "other": "{count} sütun"
  },
  "dungeonScene.brokenColumns": {
    "one": "bir kırık sütun",
    "other": "{count} kırık sütun"
  },
  "dungeonScene.poolPart": "Zeminin bir kısmını bir su birikintisi kaplıyor.",
  "dungeonScene.poolMost": "Zeminin büyük kısmı su altında.",
  "dungeonScene.feature.column": "Sütun",
  "dungeonScene.feature.brokenColumn": "Kırık sütun",
  "dungeonScene.feature.tree": "Ağaç",
  "dungeonScene.feature.river": "Nehir",
  "dungeonScene.feature.lake": "Göl",
  "dungeonScene.feature.riverBridge": "Köprü",
  "dungeonScene.terrain": "Arazi: {list}.",
  "dungeonScene.growth": "Buradaki bitki örtüsü: {list}.",
  "dungeonScene.growthItem.ivy": "sarmaşık",
  "dungeonScene.growthItem.vine": "çiçekli sarmaşıklar",
  "dungeonScene.growthItem.creeper": "kurumuş sarılıcı bitkiler",
  "dungeonScene.growthItem.roots": "kökler",
  "dungeonScene.growthItem.fern": "eğrelti otları",
  "dungeonScene.growthItem.moss": "yosun",
  "dungeonScene.growthItem.fungi": "soluk mantarlar",
  "dungeonScene.growthItem.grass": "yabani otlar",
  "dungeonScene.terrain.count": "{name} ×{count}",
  "dungeonScene.terrain.high": "{name}, {height} ft yüksekliğinde",
  "dungeonScene.terrain.deep": "{name}, {depth} ft derinliğinde",
  "dungeonScene.terrain.toFloor": "{name}, {floor} katına iniyor",
  "dungeonScene.terrain.bottomless": "{name}, dipsiz"
} satisfies Record<string, Message>;
