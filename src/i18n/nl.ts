import type { TranslationKey } from './en';

const nl: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Nieuw toevoegen',
  'input.placeholder': 'Plak een link of <iframe>-code',
  'input.placeholderReplace': 'Plak een link om deze slide te vervangen',
  'emptyState.title': 'Sleep hier een afbeelding, video, audio of bestand naartoe',
  'emptyState.subtitle':
    'Klik om een bestand te kiezen, of plak hierboven een link — sleep er meerdere tegelijk om een diavoorstelling te maken',
  'clear.button': 'Wissen',

  'carousel.prev': 'Vorige',
  'carousel.next': 'Volgende',
  'carousel.play': 'Diavoorstelling afspelen',
  'carousel.pause': 'Diavoorstelling pauzeren',
  'carousel.goTo': 'Ga naar item {n}',

  'kind.image': 'Afbeelding',
  'kind.video': 'Video',
  'kind.audio': 'Audio',
  'kind.text': 'Tekstbestand',
  'kind.doc': 'Document',
  'kind.iframe': 'Link',

  'preview.zoomHint': 'Scroll om te zoomen • sleep om te verschuiven',
  'preview.loopToggle': 'Video herhalen',
  'preview.downloadFile': 'Bestand downloaden',
  'preview.openFile': 'Bestand openen',

  'reconnect.hintHandle': 'Toegang moet opnieuw worden bevestigd nadat de browser is heropend.',
  'reconnect.hintSession':
    'Deze browser kan geen verwijzing naar lokale bestanden bewaren tussen sessies — selecteer het bestand opnieuw om weer een voorbeeld te zien.',
  'reconnect.buttonHandle': 'Bestand opnieuw verbinden',
  'reconnect.buttonSession': 'Bestand opnieuw kiezen',
  'reconnect.defaultLabel': 'Eerder ingevoegd bestand',

  'error.unrecognized': 'Kon die invoer niet herkennen. Probeer een directe link, een <iframe>-fragment, of sleep/kies een bestand.',
  'error.readFailed': 'Kon dat bestand niet lezen.',
  'error.saveFailed': 'Ingevoegd, maar kon niet worden opgeslagen voor de volgende keer.',

  'settings.title': 'Instellingen',
  'settings.open': 'Instellingen',
  'settings.close': 'Instellingen sluiten',
  'settings.theme': 'Thema',
  'settings.theme.light': 'Licht',
  'settings.theme.dark': 'Donker',
  'settings.language': 'Taal',
  'settings.windowLayout': 'Vensters',
  'settings.windowLayout.one': '1 venster',
  'settings.windowLayout.two': '2 vensters (boven & onder)',

  'slot.top': 'Bovenste venster',
  'slot.bottom': 'Onderste venster',
  'slot.divider': 'Sleep om formaat te wijzigen',

  'slide.replace': 'Deze slide vervangen',
  'slide.remove': 'Deze slide verwijderen',

  'settings.reconnectAll': 'Alle bestanden opnieuw verbinden',
  'settings.autoplaySpeed': 'Diaduur',
  'settings.autoplaySpeed.seconds': '{n} sec',
};

export default nl;
