import type { TranslationKey } from './en';

const cs: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Přidat nové',
  'input.placeholder': 'Vložte odkaz nebo kód <iframe>',
  'input.placeholderReplace': 'Vložte odkaz pro nahrazení tohoto snímku',
  'emptyState.title': 'Přetáhněte sem obrázek, video, zvuk nebo soubor',
  'emptyState.subtitle': 'Klikněte pro výběr souboru, nebo vložte odkaz výše — přetáhněte více najednou a vytvořte prezentaci',
  'clear.button': 'Vymazat',

  'carousel.prev': 'Předchozí',
  'carousel.next': 'Další',
  'carousel.play': 'Spustit prezentaci',
  'carousel.pause': 'Pozastavit prezentaci',
  'carousel.goTo': 'Přejít na položku {n}',

  'kind.image': 'Obrázek',
  'kind.video': 'Video',
  'kind.audio': 'Zvuk',
  'kind.text': 'Textový soubor',
  'kind.doc': 'Dokument',
  'kind.iframe': 'Odkaz',

  'preview.zoomHint': 'Rolováním přiblížíte • tažením posunete',
  'preview.loopToggle': 'Opakovat video',
  'preview.downloadFile': 'Stáhnout soubor',
  'preview.openFile': 'Otevřít soubor',

  'reconnect.hintHandle': 'Po opětovném otevření prohlížeče je nutné znovu potvrdit přístup.',
  'reconnect.hintSession':
    'Tento prohlížeč si nemůže uchovat odkaz na místní soubory mezi relacemi — vyberte jej znovu pro náhled.',
  'reconnect.buttonHandle': 'Znovu připojit soubor',
  'reconnect.buttonSession': 'Vybrat soubor znovu',
  'reconnect.defaultLabel': 'Dříve vložený soubor',

  'error.unrecognized': 'Vstup se nepodařilo rozpoznat. Zkuste přímý odkaz, kód <iframe>, nebo přetáhněte/vyberte soubor.',
  'error.readFailed': 'Tento soubor se nepodařilo přečíst.',
  'error.saveFailed': 'Vloženo, ale nepodařilo se uložit pro příště.',

  'settings.title': 'Nastavení',
  'settings.open': 'Nastavení',
  'settings.close': 'Zavřít nastavení',
  'settings.theme': 'Motiv',
  'settings.theme.light': 'Světlý',
  'settings.theme.dark': 'Tmavý',
  'settings.language': 'Jazyk',
  'settings.windowLayout': 'Okna',
  'settings.windowLayout.one': '1 okno',
  'settings.windowLayout.two': '2 okna (horní a dolní)',

  'slot.top': 'Horní okno',
  'slot.bottom': 'Dolní okno',
  'slot.divider': 'Přetažením změníte velikost',

  'slide.replace': 'Nahradit tento snímek',
  'slide.remove': 'Odebrat tento snímek',

  'settings.reconnectAll': 'Znovu připojit všechny soubory',
  'settings.autoplaySpeed': 'Doba trvání snímku',
  'settings.autoplaySpeed.seconds': '{n} s',
};

export default cs;
