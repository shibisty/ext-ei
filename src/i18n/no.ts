import type { TranslationKey } from './en';

const no: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Legg til ny',
  'input.placeholder': 'Lim inn en lenke eller <iframe>-kode',
  'input.placeholderReplace': 'Lim inn en lenke for å erstatte dette lysbildet',
  'emptyState.title': 'Dra et bilde, en video, lyd eller fil hit',
  'emptyState.subtitle':
    'Klikk for å velge en fil, eller lim inn en lenke ovenfor — slipp flere samtidig for å lage et lysbildeshow',
  'clear.button': 'Tøm',

  'carousel.prev': 'Forrige',
  'carousel.next': 'Neste',
  'carousel.play': 'Spill av lysbildeshow',
  'carousel.pause': 'Sett lysbildeshow på pause',
  'carousel.goTo': 'Gå til element {n}',

  'kind.image': 'Bilde',
  'kind.video': 'Video',
  'kind.audio': 'Lyd',
  'kind.text': 'Tekstfil',
  'kind.doc': 'Dokument',
  'kind.iframe': 'Lenke',

  'preview.zoomHint': 'Rull for å zoome • dra for å panorere',
  'preview.loopToggle': 'Gjenta video',
  'preview.downloadFile': 'Last ned fil',
  'preview.openFile': 'Åpne fil',

  'reconnect.hintHandle': 'Tilgang må bekreftes på nytt etter at nettleseren åpnes igjen.',
  'reconnect.hintSession':
    'Denne nettleseren kan ikke beholde en referanse til lokale filer mellom økter — velg filen på nytt for å forhåndsvise igjen.',
  'reconnect.buttonHandle': 'Koble til filen på nytt',
  'reconnect.buttonSession': 'Velg filen på nytt',
  'reconnect.defaultLabel': 'Tidligere innsatt fil',

  'error.unrecognized': 'Kunne ikke gjenkjenne det du la inn. Prøv en direkte lenke, en <iframe>-kodesnutt, eller dra/velg en fil.',
  'error.readFailed': 'Kunne ikke lese filen.',
  'error.saveFailed': 'Satt inn, men kunne ikke lagres til neste gang.',

  'settings.title': 'Innstillinger',
  'settings.open': 'Innstillinger',
  'settings.close': 'Lukk innstillinger',
  'settings.theme': 'Tema',
  'settings.theme.light': 'Lys',
  'settings.theme.dark': 'Mørk',
  'settings.language': 'Språk',
  'settings.windowLayout': 'Vinduer',
  'settings.windowLayout.one': '1 vindu',
  'settings.windowLayout.two': '2 vinduer (topp og bunn)',

  'slot.top': 'Øvre vindu',
  'slot.bottom': 'Nedre vindu',
  'slot.divider': 'Dra for å endre størrelse',

  'slide.replace': 'Erstatt dette lysbildet',
  'slide.remove': 'Fjern dette lysbildet',

  'settings.reconnectAll': 'Koble til alle filer på nytt',
  'settings.autoplaySpeed': 'Lysbildevarighet',
  'settings.autoplaySpeed.seconds': '{n} sek',
};

export default no;
