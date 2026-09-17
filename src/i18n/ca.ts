import type { TranslationKey } from './en';

const ca: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Afegeix nou',
  'input.placeholder': 'Enganxa un enllaç o codi <iframe>',
  'input.placeholderReplace': 'Enganxa un enllaç per substituir aquesta diapositiva',
  'emptyState.title': 'Arrossega aquí una imatge, vídeo, àudio o fitxer',
  'emptyState.subtitle': "Fes clic per triar un fitxer, o enganxa un enllaç a dalt — deixa'n diversos alhora per crear una presentació",
  'clear.button': 'Neteja',

  'carousel.prev': 'Anterior',
  'carousel.next': 'Següent',
  'carousel.play': 'Reprodueix la presentació',
  'carousel.pause': 'Pausa la presentació',
  'carousel.goTo': "Ves a l'element {n}",

  'kind.image': 'Imatge',
  'kind.video': 'Vídeo',
  'kind.audio': 'Àudio',
  'kind.text': 'Fitxer de text',
  'kind.doc': 'Document',
  'kind.iframe': 'Enllaç',

  'preview.zoomHint': "Desplaça per fer zoom • arrossega per moure't",
  'preview.loopToggle': 'Repeteix el vídeo',
  'preview.downloadFile': 'Descarrega el fitxer',
  'preview.openFile': 'Obre el fitxer',

  'reconnect.hintHandle': "Cal tornar a confirmar l'accés després de reobrir el navegador.",
  'reconnect.hintSession':
    'Aquest navegador no pot mantenir una referència a fitxers locals entre sessions — torna a seleccionar-lo per previsualitzar-lo.',
  'reconnect.buttonHandle': 'Torna a connectar el fitxer',
  'reconnect.buttonSession': 'Torna a triar el fitxer',
  'reconnect.defaultLabel': 'Fitxer inserit anteriorment',

  'error.unrecognized': "No s'ha pogut reconèixer l'entrada. Prova un enllaç directe, un fragment <iframe>, o deixa anar/tria un fitxer.",
  'error.readFailed': "No s'ha pogut llegir aquest fitxer.",
  'error.saveFailed': "S'ha inserit, però no s'ha pogut desar per a la propera vegada.",

  'settings.title': 'Configuració',
  'settings.open': 'Configuració',
  'settings.close': 'Tanca la configuració',
  'settings.theme': 'Tema',
  'settings.theme.light': 'Clar',
  'settings.theme.dark': 'Fosc',
  'settings.language': 'Idioma',
  'settings.windowLayout': 'Finestres',
  'settings.windowLayout.one': '1 finestra',
  'settings.windowLayout.two': '2 finestres (superior i inferior)',

  'slot.top': 'Finestra superior',
  'slot.bottom': 'Finestra inferior',
  'slot.divider': 'Arrossega per canviar la mida',

  'slide.replace': 'Substitueix aquesta diapositiva',
  'slide.remove': 'Elimina aquesta diapositiva',

  'settings.reconnectAll': 'Reconnecta tots els fitxers',
  'settings.autoplaySpeed': 'Durada de la diapositiva',
  'settings.autoplaySpeed.seconds': '{n} s',
};

export default ca;
