import type { TranslationKey } from './en';

const it: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Aggiungi nuovo',
  'input.placeholder': 'Incolla un link o codice <iframe>',
  'input.placeholderReplace': 'Incolla un link per sostituire questa slide',
  'emptyState.title': "Trascina qui un'immagine, un video, un audio o un file",
  'emptyState.subtitle':
    'Clicca per scegliere un file, oppure incolla un link qui sopra — trascina più file insieme per creare una presentazione',
  'clear.button': 'Cancella',

  'carousel.prev': 'Precedente',
  'carousel.next': 'Successivo',
  'carousel.play': 'Avvia presentazione',
  'carousel.pause': 'Metti in pausa',
  'carousel.goTo': "Vai all'elemento {n}",

  'kind.image': 'Immagine',
  'kind.video': 'Video',
  'kind.audio': 'Audio',
  'kind.text': 'File di testo',
  'kind.doc': 'Documento',
  'kind.iframe': 'Link',

  'preview.zoomHint': 'Scorri per zoomare • trascina per spostare',
  'preview.loopToggle': 'Ripeti video',
  'preview.downloadFile': 'Scarica file',
  'preview.openFile': 'Apri file',

  'reconnect.hintHandle': "L'accesso deve essere riconfermato dopo aver riaperto il browser.",
  'reconnect.hintSession':
    'Questo browser non può mantenere un riferimento ai file locali tra le sessioni — riseleziona il file per visualizzarlo di nuovo.',
  'reconnect.buttonHandle': 'Ricollega file',
  'reconnect.buttonSession': 'Scegli di nuovo il file',
  'reconnect.defaultLabel': 'File inserito in precedenza',

  'error.unrecognized':
    "Impossibile riconoscere l'input. Prova con un link diretto, uno snippet <iframe>, oppure trascina/scegli un file.",
  'error.readFailed': 'Impossibile leggere questo file.',
  'error.saveFailed': 'Inserito, ma non è stato possibile salvarlo per la prossima volta.',

  'settings.title': 'Impostazioni',
  'settings.open': 'Impostazioni',
  'settings.close': 'Chiudi impostazioni',
  'settings.theme': 'Tema',
  'settings.theme.light': 'Chiaro',
  'settings.theme.dark': 'Scuro',
  'settings.language': 'Lingua',
  'settings.windowLayout': 'Finestre',
  'settings.windowLayout.one': '1 finestra',
  'settings.windowLayout.two': '2 finestre (in alto e in basso)',

  'slot.top': 'Finestra superiore',
  'slot.bottom': 'Finestra inferiore',
  'slot.divider': 'Trascina per ridimensionare',

  'slide.replace': 'Sostituisci questa slide',
  'slide.remove': 'Rimuovi questa slide',

  'settings.reconnectAll': 'Riconnetti tutti i file',
  'settings.autoplaySpeed': 'Durata diapositiva',
  'settings.autoplaySpeed.seconds': '{n} s',
};

export default it;
