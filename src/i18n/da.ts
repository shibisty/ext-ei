import type { TranslationKey } from './en';

const da: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Tilføj ny',
  'input.placeholder': 'Indsæt et link eller <iframe>-kode',
  'input.placeholderReplace': 'Indsæt et link for at erstatte dette dias',
  'emptyState.title': 'Træk et billede, en video, lyd eller fil herhen',
  'emptyState.subtitle': 'Klik for at vælge en fil, eller indsæt et link ovenfor — slip flere på én gang for at lave et diasshow',
  'clear.button': 'Ryd',

  'carousel.prev': 'Forrige',
  'carousel.next': 'Næste',
  'carousel.play': 'Afspil diasshow',
  'carousel.pause': 'Sæt diasshow på pause',
  'carousel.goTo': 'Gå til element {n}',

  'kind.image': 'Billede',
  'kind.video': 'Video',
  'kind.audio': 'Lyd',
  'kind.text': 'Tekstfil',
  'kind.doc': 'Dokument',
  'kind.iframe': 'Link',

  'preview.zoomHint': 'Rul for at zoome • træk for at panorere',
  'preview.loopToggle': 'Gentag video',
  'preview.downloadFile': 'Download fil',
  'preview.openFile': 'Åbn fil',

  'reconnect.hintHandle': 'Adgang skal bekræftes igen efter genåbning af browseren.',
  'reconnect.hintSession':
    'Denne browser kan ikke bevare en reference til lokale filer mellem sessioner — vælg den igen for at forhåndsvise.',
  'reconnect.buttonHandle': 'Genopret forbindelse til fil',
  'reconnect.buttonSession': 'Vælg fil igen',
  'reconnect.defaultLabel': 'Tidligere indsat fil',

  'error.unrecognized': 'Kunne ikke genkende det indtastede. Prøv et direkte link, en <iframe>-kode, eller slip/vælg en fil.',
  'error.readFailed': 'Kunne ikke læse den fil.',
  'error.saveFailed': 'Indsat, men kunne ikke gemmes til næste gang.',

  'settings.title': 'Indstillinger',
  'settings.open': 'Indstillinger',
  'settings.close': 'Luk indstillinger',
  'settings.theme': 'Tema',
  'settings.theme.light': 'Lys',
  'settings.theme.dark': 'Mørk',
  'settings.language': 'Sprog',
  'settings.windowLayout': 'Vinduer',
  'settings.windowLayout.one': '1 vindue',
  'settings.windowLayout.two': '2 vinduer (øverst og nederst)',

  'slot.top': 'Øverste vindue',
  'slot.bottom': 'Nederste vindue',
  'slot.divider': 'Træk for at ændre størrelse',

  'slide.replace': 'Erstat dette dias',
  'slide.remove': 'Fjern dette dias',

  'settings.reconnectAll': 'Genopret forbindelse til alle filer',
  'settings.autoplaySpeed': 'Diasvarighed',
  'settings.autoplaySpeed.seconds': '{n} sek',
};

export default da;
