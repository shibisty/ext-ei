import type { TranslationKey } from './en';

const hu: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Új hozzáadása',
  'input.placeholder': 'Illessz be egy linket vagy <iframe> kódot',
  'input.placeholderReplace': 'Illessz be egy linket a dia cseréjéhez',
  'emptyState.title': 'Húzz ide egy képet, videót, hangfájlt vagy fájlt',
  'emptyState.subtitle': 'Kattints fájl kiválasztásához, vagy illessz be linket fent — húzz be többet egyszerre diavetítés készítéséhez',
  'clear.button': 'Törlés',

  'carousel.prev': 'Előző',
  'carousel.next': 'Következő',
  'carousel.play': 'Diavetítés indítása',
  'carousel.pause': 'Diavetítés szüneteltetése',
  'carousel.goTo': 'Ugrás a(z) {n}. elemre',

  'kind.image': 'Kép',
  'kind.video': 'Videó',
  'kind.audio': 'Hang',
  'kind.text': 'Szövegfájl',
  'kind.doc': 'Dokumentum',
  'kind.iframe': 'Link',

  'preview.zoomHint': 'Görgetés a nagyításhoz • húzás a mozgatáshoz',
  'preview.loopToggle': 'Videó ismétlése',
  'preview.downloadFile': 'Fájl letöltése',
  'preview.openFile': 'Fájl megnyitása',

  'reconnect.hintHandle': 'A hozzáférést a böngésző újranyitása után újra meg kell erősíteni.',
  'reconnect.hintSession':
    'Ez a böngésző nem tud hivatkozást megőrizni a helyi fájlokra munkamenetek között — válaszd ki újra az előnézethez.',
  'reconnect.buttonHandle': 'Fájl újracsatlakoztatása',
  'reconnect.buttonSession': 'Fájl kiválasztása újra',
  'reconnect.defaultLabel': 'Korábban beszúrt fájl',

  'error.unrecognized': 'Nem sikerült felismerni a bevitt adatot. Próbálj közvetlen linket, <iframe> kódrészletet, vagy húzz be/válassz ki egy fájlt.',
  'error.readFailed': 'Nem sikerült beolvasni a fájlt.',
  'error.saveFailed': 'Beszúrva, de nem sikerült elmenteni a következő alkalomra.',

  'settings.title': 'Beállítások',
  'settings.open': 'Beállítások',
  'settings.close': 'Beállítások bezárása',
  'settings.theme': 'Téma',
  'settings.theme.light': 'Világos',
  'settings.theme.dark': 'Sötét',
  'settings.language': 'Nyelv',
  'settings.windowLayout': 'Ablakok',
  'settings.windowLayout.one': '1 ablak',
  'settings.windowLayout.two': '2 ablak (fent és lent)',

  'slot.top': 'Felső ablak',
  'slot.bottom': 'Alsó ablak',
  'slot.divider': 'Húzd az átméretezéshez',

  'slide.replace': 'Dia cseréje',
  'slide.remove': 'Dia eltávolítása',

  'settings.reconnectAll': 'Összes fájl újracsatlakoztatása',
  'settings.autoplaySpeed': 'Dia időtartama',
  'settings.autoplaySpeed.seconds': '{n} mp',
};

export default hu;
