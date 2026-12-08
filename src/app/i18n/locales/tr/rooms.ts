import type { Message } from '../../types';

export const rooms = {
  "rooms.carve": "Oda aç",
  "rooms.fill": "Doldur",
  "rooms.door": "Kapı",
  "rooms.rectangle": "Dikdörtgen",
  "rooms.points": "Noktalar",
  "rooms.lasso": "Kement",
  "rooms.brush": "Fırça",
  "rooms.brushSize": "Fırça boyutu",
  "rooms.bucket": "Dolgu kovası",
  "rooms.bucketTip": "Odanın zeminini çizilmiş duvarlara kadar açmak için odanın içine tıkla veya sürükle",
  "rooms.bucketRadius": "Kova yarıçapı",
  "rooms.bucketSensitivity": "Kenar hassasiyeti",
  "rooms.stabilize": "Dengeleme",
  "rooms.experimental.label": "Oda dolgusu",
  "rooms.experimental.hint": "Aydınlatma aracının oda modundaki Dolgu Kovası: çizilmiş bir haritada tıkla veya sürükle; araç, görseldeki duvarlara kadar zemini algılayıp odayı açar. Kapalıyken kova gizlenir.",
  "rooms.bucketFoundNothing": "Kova burada zemin bulamadı. Başka bir nokta veya hassasiyet değeri dene",
  "rooms.carveTip": "Kayayı oyarak oda aç. Doldurmak için Alt tuşunu basılı tut",
  "rooms.fillTip": "Boşluğu yeniden kayayla doldur. Oda açmak için Alt tuşunu basılı tut",
  "rooms.rectangleTip": "Izgaraya hizalamak için Shift tuşunu basılı tut",
  "rooms.pointsTip": "Köşelere tıkla, şekli kapatmak için ilk köşeye yeniden tıkla. Shift ile ızgaraya hizala",
  "rooms.doorHint": "Bir açıklık boyunca sürükle. Gizli kapı için Alt tuşunu basılı tut"
} satisfies Record<string, Message>;
