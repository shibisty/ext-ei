import type { TranslationKey } from './en';

const sk: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Pridať nové',
  'input.placeholder': 'Vložte odkaz alebo kód <iframe>',
  'input.placeholderReplace': 'Vložte odkaz na nahradenie tejto snímky',
  'emptyState.title': 'Sem presuňte obrázok, video, zvuk alebo súbor',
  'emptyState.subtitle': 'Kliknutím vyberte súbor alebo vložte odkaz vyššie — presuňte viacero naraz a vytvorte prezentáciu',
  'clear.button': 'Vymazať',

  'carousel.prev': 'Predchádzajúce',
  'carousel.next': 'Ďalšie',
  'carousel.play': 'Spustiť prezentáciu',
  'carousel.pause': 'Pozastaviť prezentáciu',
  'carousel.goTo': 'Prejsť na položku {n}',

  'kind.image': 'Obrázok',
  'kind.video': 'Video',
  'kind.audio': 'Zvuk',
  'kind.text': 'Textový súbor',
  'kind.doc': 'Dokument',
  'kind.iframe': 'Odkaz',

  'preview.zoomHint': 'Rolovaním priblížite • ťahaním posuniete',
  'preview.loopToggle': 'Opakovať video',
  'preview.downloadFile': 'Stiahnuť súbor',
  'preview.openFile': 'Otvoriť súbor',

  'reconnect.hintHandle': 'Po opätovnom otvorení prehliadača je potrebné znova potvrdiť prístup.',
  'reconnect.hintSession':
    'Tento prehliadač si nedokáže uchovať odkaz na lokálne súbory medzi reláciami — vyberte ho znova pre náhľad.',
  'reconnect.buttonHandle': 'Znova pripojiť súbor',
  'reconnect.buttonSession': 'Vybrať súbor znova',
  'reconnect.defaultLabel': 'Predtým vložený súbor',

  'error.unrecognized': 'Zadaný vstup sa nepodarilo rozpoznať. Skúste priamy odkaz, kód <iframe>, alebo súbor presuňte či vyberte.',
  'error.readFailed': 'Tento súbor sa nepodarilo prečítať.',
  'error.saveFailed': 'Vložené, ale nepodarilo sa uložiť pre nabudúce.',

  'settings.title': 'Nastavenia',
  'settings.open': 'Nastavenia',
  'settings.close': 'Zavrieť nastavenia',
  'settings.theme': 'Motív',
  'settings.theme.light': 'Svetlý',
  'settings.theme.dark': 'Tmavý',
  'settings.language': 'Jazyk',
  'settings.windowLayout': 'Okná',
  'settings.windowLayout.one': '1 okno',
  'settings.windowLayout.two': '2 okná (horné a dolné)',

  'slot.top': 'Horné okno',
  'slot.bottom': 'Dolné okno',
  'slot.divider': 'Ťahaním zmeníte veľkosť',

  'slide.replace': 'Nahradiť túto snímku',
  'slide.remove': 'Odstrániť túto snímku',

  'settings.reconnectAll': 'Znova pripojiť všetky súbory',
  'settings.autoplaySpeed': 'Trvanie snímky',
  'settings.autoplaySpeed.seconds': '{n} s',
};

export default sk;
