import type { TranslationKey } from './en';

const de: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Neu hinzufügen',
  'input.placeholder': 'Link oder <iframe>-Code einfügen',
  'input.placeholderReplace': 'Link einfügen, um diese Folie zu ersetzen',
  'emptyState.title': 'Bild, Video, Audio oder Datei hierher ziehen',
  'emptyState.subtitle': 'Klicken, um eine Datei auszuwählen, oder oben einen Link einfügen — mehrere gleichzeitig ablegen, um eine Diashow zu erstellen',
  'clear.button': 'Löschen',

  'carousel.prev': 'Zurück',
  'carousel.next': 'Weiter',
  'carousel.play': 'Diashow abspielen',
  'carousel.pause': 'Diashow pausieren',
  'carousel.goTo': 'Zu Element {n} springen',

  'kind.image': 'Bild',
  'kind.video': 'Video',
  'kind.audio': 'Audio',
  'kind.text': 'Textdatei',
  'kind.doc': 'Dokument',
  'kind.iframe': 'Link',

  'preview.zoomHint': 'Scrollen zum Zoomen • Ziehen zum Verschieben',
  'preview.loopToggle': 'Video wiederholen',
  'preview.downloadFile': 'Datei herunterladen',
  'preview.openFile': 'Datei öffnen',

  'reconnect.hintHandle': 'Der Zugriff muss nach dem erneuten Öffnen des Browsers bestätigt werden.',
  'reconnect.hintSession':
    'Dieser Browser kann keinen Verweis auf lokale Dateien über Sitzungen hinweg speichern — zum Vorschauen erneut auswählen.',
  'reconnect.buttonHandle': 'Datei erneut verbinden',
  'reconnect.buttonSession': 'Datei erneut auswählen',
  'reconnect.defaultLabel': 'Zuvor eingefügte Datei',

  'error.unrecognized': 'Diese Eingabe konnte nicht erkannt werden. Versuche es mit einem direkten Link, einem <iframe>-Code oder ziehe/wähle eine Datei.',
  'error.readFailed': 'Diese Datei konnte nicht gelesen werden.',
  'error.saveFailed': 'Eingefügt, konnte aber nicht für das nächste Mal gespeichert werden.',

  'settings.title': 'Einstellungen',
  'settings.open': 'Einstellungen',
  'settings.close': 'Einstellungen schließen',
  'settings.theme': 'Darstellung',
  'settings.theme.light': 'Hell',
  'settings.theme.dark': 'Dunkel',
  'settings.language': 'Sprache',
  'settings.windowLayout': 'Fenster',
  'settings.windowLayout.one': '1 Fenster',
  'settings.windowLayout.two': '2 Fenster (oben & unten)',

  'slot.top': 'Oberes Fenster',
  'slot.bottom': 'Unteres Fenster',
  'slot.divider': 'Ziehen zum Ändern der Größe',

  'slide.replace': 'Diese Folie ersetzen',
  'slide.remove': 'Diese Folie entfernen',

  'settings.reconnectAll': 'Alle Dateien neu verbinden',
  'settings.autoplaySpeed': 'Foliendauer',
  'settings.autoplaySpeed.seconds': '{n} Sek.',
};

export default de;
