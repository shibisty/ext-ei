import type { TranslationKey } from './en';

const ro: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Adaugă nou',
  'input.placeholder': 'Lipește un link sau cod <iframe>',
  'input.placeholderReplace': 'Lipește un link pentru a înlocui acest slide',
  'emptyState.title': 'Trage o imagine, un videoclip, un fișier audio sau un fișier aici',
  'emptyState.subtitle': 'Apasă pentru a alege un fișier sau lipește un link mai sus — trage mai multe deodată pentru a crea o prezentare',
  'clear.button': 'Golește',

  'carousel.prev': 'Înapoi',
  'carousel.next': 'Înainte',
  'carousel.play': 'Pornește prezentarea',
  'carousel.pause': 'Pune pauză prezentării',
  'carousel.goTo': 'Mergi la elementul {n}',

  'kind.image': 'Imagine',
  'kind.video': 'Video',
  'kind.audio': 'Audio',
  'kind.text': 'Fișier text',
  'kind.doc': 'Document',
  'kind.iframe': 'Link',

  'preview.zoomHint': 'Derulează pentru zoom • trage pentru a deplasa',
  'preview.loopToggle': 'Repetă videoclipul',
  'preview.downloadFile': 'Descarcă fișierul',
  'preview.openFile': 'Deschide fișierul',

  'reconnect.hintHandle': 'Accesul trebuie reconfirmat după redeschiderea browserului.',
  'reconnect.hintSession':
    'Acest browser nu poate păstra o referință la fișierele locale între sesiuni — selectează-l din nou pentru previzualizare.',
  'reconnect.buttonHandle': 'Reconectează fișierul',
  'reconnect.buttonSession': 'Alege fișierul din nou',
  'reconnect.defaultLabel': 'Fișier inserat anterior',

  'error.unrecognized': 'Datele introduse nu au fost recunoscute. Încearcă un link direct, un fragment <iframe> sau trage/alege un fișier.',
  'error.readFailed': 'Fișierul nu a putut fi citit.',
  'error.saveFailed': 'Inserat, dar nu a putut fi salvat pentru data viitoare.',

  'settings.title': 'Setări',
  'settings.open': 'Setări',
  'settings.close': 'Închide setările',
  'settings.theme': 'Temă',
  'settings.theme.light': 'Deschisă',
  'settings.theme.dark': 'Închisă',
  'settings.language': 'Limbă',
  'settings.windowLayout': 'Ferestre',
  'settings.windowLayout.one': '1 fereastră',
  'settings.windowLayout.two': '2 ferestre (sus și jos)',

  'slot.top': 'Fereastra de sus',
  'slot.bottom': 'Fereastra de jos',
  'slot.divider': 'Trage pentru a redimensiona',

  'slide.replace': 'Înlocuiește acest slide',
  'slide.remove': 'Elimină acest slide',

  'settings.reconnectAll': 'Reconectează toate fișierele',
  'settings.autoplaySpeed': 'Durata diapozitivului',
  'settings.autoplaySpeed.seconds': '{n} sec',
};

export default ro;
