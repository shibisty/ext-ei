import type { TranslationKey } from './en';

const sv: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Lägg till nytt',
  'input.placeholder': 'Klistra in en länk eller <iframe>-kod',
  'input.placeholderReplace': 'Klistra in en länk för att ersätta denna bild',
  'emptyState.title': 'Dra en bild, video, ljudfil eller fil hit',
  'emptyState.subtitle': 'Klicka för att välja en fil, eller klistra in en länk ovan — släpp flera samtidigt för att skapa ett bildspel',
  'clear.button': 'Rensa',

  'carousel.prev': 'Föregående',
  'carousel.next': 'Nästa',
  'carousel.play': 'Spela upp bildspel',
  'carousel.pause': 'Pausa bildspel',
  'carousel.goTo': 'Gå till objekt {n}',

  'kind.image': 'Bild',
  'kind.video': 'Video',
  'kind.audio': 'Ljud',
  'kind.text': 'Textfil',
  'kind.doc': 'Dokument',
  'kind.iframe': 'Länk',

  'preview.zoomHint': 'Scrolla för att zooma • dra för att panorera',
  'preview.loopToggle': 'Loopa video',
  'preview.downloadFile': 'Ladda ner fil',
  'preview.openFile': 'Öppna fil',

  'reconnect.hintHandle': 'Åtkomsten måste bekräftas igen efter att webbläsaren öppnats på nytt.',
  'reconnect.hintSession':
    'Den här webbläsaren kan inte behålla en referens till lokala filer mellan sessioner — välj den igen för att förhandsgranska.',
  'reconnect.buttonHandle': 'Återanslut fil',
  'reconnect.buttonSession': 'Välj fil igen',
  'reconnect.defaultLabel': 'Tidigare infogad fil',

  'error.unrecognized': 'Kunde inte tolka det du angav. Prova en direktlänk, ett <iframe>-utdrag, eller släpp/välj en fil.',
  'error.readFailed': 'Kunde inte läsa den filen.',
  'error.saveFailed': 'Infogad, men kunde inte sparas till nästa gång.',

  'settings.title': 'Inställningar',
  'settings.open': 'Inställningar',
  'settings.close': 'Stäng inställningar',
  'settings.theme': 'Tema',
  'settings.theme.light': 'Ljust',
  'settings.theme.dark': 'Mörkt',
  'settings.language': 'Språk',
  'settings.windowLayout': 'Fönster',
  'settings.windowLayout.one': '1 fönster',
  'settings.windowLayout.two': '2 fönster (övre och nedre)',

  'slot.top': 'Övre fönster',
  'slot.bottom': 'Nedre fönster',
  'slot.divider': 'Dra för att ändra storlek',

  'slide.replace': 'Ersätt denna bild',
  'slide.remove': 'Ta bort denna bild',

  'settings.reconnectAll': 'Återanslut alla filer',
  'settings.autoplaySpeed': 'Bildlängd',
  'settings.autoplaySpeed.seconds': '{n} sek',
};

export default sv;
