import type { TranslationKey } from './en';

const lt: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Pridėti naują',
  'input.placeholder': 'Įklijuokite nuorodą arba <iframe> kodą',
  'input.placeholderReplace': 'Įklijuokite nuorodą, kad pakeistumėte šią skaidrę',
  'emptyState.title': 'Vilkite čia paveikslėlį, vaizdo įrašą, garso įrašą ar failą',
  'emptyState.subtitle':
    'Spustelėkite, kad pasirinktumėte failą, arba įklijuokite nuorodą aukščiau — vilkite kelis vienu metu, kad sukurtumėte skaidrių demonstraciją',
  'clear.button': 'Išvalyti',

  'carousel.prev': 'Atgal',
  'carousel.next': 'Toliau',
  'carousel.play': 'Paleisti skaidrių demonstraciją',
  'carousel.pause': 'Pristabdyti skaidrių demonstraciją',
  'carousel.goTo': 'Eiti į elementą {n}',

  'kind.image': 'Paveikslėlis',
  'kind.video': 'Vaizdo įrašas',
  'kind.audio': 'Garso įrašas',
  'kind.text': 'Teksto failas',
  'kind.doc': 'Dokumentas',
  'kind.iframe': 'Nuoroda',

  'preview.zoomHint': 'Slinkite, kad priartintumėte • vilkite, kad judėtumėte',
  'preview.loopToggle': 'Kartoti vaizdo įrašą',
  'preview.downloadFile': 'Atsisiųsti failą',
  'preview.openFile': 'Atverti failą',

  'reconnect.hintHandle': 'Prieigą reikia patvirtinti iš naujo kiekvieną kartą atidarius naršyklę.',
  'reconnect.hintSession':
    'Ši naršyklė negali išsaugoti nuorodos į vietinius failus tarp seansų — pasirinkite failą iš naujo, kad peržiūrėtumėte dar kartą.',
  'reconnect.buttonHandle': 'Prijungti failą iš naujo',
  'reconnect.buttonSession': 'Pasirinkti failą iš naujo',
  'reconnect.defaultLabel': 'Anksčiau įterptas failas',

  'error.unrecognized': 'Nepavyko atpažinti įvesties. Pabandykite tiesioginę nuorodą, <iframe> kodą arba nuvilkite ar pasirinkite failą.',
  'error.readFailed': 'Nepavyko perskaityti šio failo.',
  'error.saveFailed': 'Įterpta, bet nepavyko išsaugoti kitam kartui.',

  'settings.title': 'Nustatymai',
  'settings.open': 'Nustatymai',
  'settings.close': 'Uždaryti nustatymus',
  'settings.theme': 'Tema',
  'settings.theme.light': 'Šviesi',
  'settings.theme.dark': 'Tamsi',
  'settings.language': 'Kalba',
  'settings.windowLayout': 'Langai',
  'settings.windowLayout.one': '1 langas',
  'settings.windowLayout.two': '2 langai (viršuje ir apačioje)',

  'slot.top': 'Viršutinis langas',
  'slot.bottom': 'Apatinis langas',
  'slot.divider': 'Vilkite, kad pakeistumėte dydį',

  'slide.replace': 'Pakeisti šią skaidrę',
  'slide.remove': 'Pašalinti šią skaidrę',

  'settings.reconnectAll': 'Iš naujo prijungti visus failus',
  'settings.autoplaySpeed': 'Skaidrės trukmė',
  'settings.autoplaySpeed.seconds': '{n} s',
};

export default lt;
