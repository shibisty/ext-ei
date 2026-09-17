import type { TranslationKey } from './en';

const sl: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Dodaj novo',
  'input.placeholder': 'Prilepi povezavo ali kodo <iframe>',
  'input.placeholderReplace': 'Prilepi povezavo za zamenjavo tega diapozitiva',
  'emptyState.title': 'Sem povlecite sliko, video, zvok ali datoteko',
  'emptyState.subtitle': 'Kliknite za izbiro datoteke ali prilepite povezavo zgoraj — povlecite več hkrati za predstavitev',
  'clear.button': 'Počisti',

  'carousel.prev': 'Prejšnji',
  'carousel.next': 'Naslednji',
  'carousel.play': 'Predvajaj predstavitev',
  'carousel.pause': 'Ustavi predstavitev',
  'carousel.goTo': 'Pojdi na element {n}',

  'kind.image': 'Slika',
  'kind.video': 'Video',
  'kind.audio': 'Zvok',
  'kind.text': 'Besedilna datoteka',
  'kind.doc': 'Dokument',
  'kind.iframe': 'Povezava',

  'preview.zoomHint': 'Povlecite drsnik za povečavo • povlecite za premikanje',
  'preview.loopToggle': 'Ponavljaj video',
  'preview.downloadFile': 'Prenesi datoteko',
  'preview.openFile': 'Odpri datoteko',

  'reconnect.hintHandle': 'Po ponovnem odprtju brskalnika je treba dostop znova potrditi.',
  'reconnect.hintSession':
    'Ta brskalnik ne more ohraniti sklica na lokalne datoteke med sejami — za predogled jo izberite znova.',
  'reconnect.buttonHandle': 'Znova poveži datoteko',
  'reconnect.buttonSession': 'Znova izberi datoteko',
  'reconnect.defaultLabel': 'Predhodno vstavljena datoteka',

  'error.unrecognized': 'Vnosa ni bilo mogoče prepoznati. Poskusite z neposredno povezavo, kodo <iframe> ali povlecite/izberite datoteko.',
  'error.readFailed': 'Te datoteke ni bilo mogoče prebrati.',
  'error.saveFailed': 'Vstavljeno, vendar shranjevanje za naslednjič ni uspelo.',

  'settings.title': 'Nastavitve',
  'settings.open': 'Nastavitve',
  'settings.close': 'Zapri nastavitve',
  'settings.theme': 'Tema',
  'settings.theme.light': 'Svetla',
  'settings.theme.dark': 'Temna',
  'settings.language': 'Jezik',
  'settings.windowLayout': 'Okna',
  'settings.windowLayout.one': '1 okno',
  'settings.windowLayout.two': '2 okni (zgornje in spodnje)',

  'slot.top': 'Zgornje okno',
  'slot.bottom': 'Spodnje okno',
  'slot.divider': 'Povlecite za spremembo velikosti',

  'slide.replace': 'Zamenjaj ta diapozitiv',
  'slide.remove': 'Odstrani ta diapozitiv',

  'settings.reconnectAll': 'Znova poveži vse datoteke',
  'settings.autoplaySpeed': 'Trajanje diapozitiva',
  'settings.autoplaySpeed.seconds': '{n} s',
};

export default sl;
