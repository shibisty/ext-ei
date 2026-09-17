import type { TranslationKey } from './en';

const hr: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Dodaj novo',
  'input.placeholder': 'Zalijepi poveznicu ili <iframe> kôd',
  'input.placeholderReplace': 'Zalijepi poveznicu za zamjenu ovog slajda',
  'emptyState.title': 'Ovdje povuci sliku, video, audio ili datoteku',
  'emptyState.subtitle': 'Klikni za odabir datoteke ili zalijepi poveznicu iznad — povuci nekoliko odjednom za slideshow',
  'clear.button': 'Očisti',

  'carousel.prev': 'Prethodno',
  'carousel.next': 'Sljedeće',
  'carousel.play': 'Pokreni slideshow',
  'carousel.pause': 'Pauziraj slideshow',
  'carousel.goTo': 'Idi na stavku {n}',

  'kind.image': 'Slika',
  'kind.video': 'Video',
  'kind.audio': 'Audio',
  'kind.text': 'Tekstualna datoteka',
  'kind.doc': 'Dokument',
  'kind.iframe': 'Poveznica',

  'preview.zoomHint': 'Skroluj za zumiranje • povuci za pomicanje',
  'preview.loopToggle': 'Ponavljaj video',
  'preview.downloadFile': 'Preuzmi datoteku',
  'preview.openFile': 'Otvori datoteku',

  'reconnect.hintHandle': 'Pristup je potrebno ponovno potvrditi nakon ponovnog otvaranja preglednika.',
  'reconnect.hintSession':
    'Ovaj preglednik ne može zadržati referencu na lokalne datoteke između sesija — ponovno odaberi datoteku za pregled.',
  'reconnect.buttonHandle': 'Ponovno poveži datoteku',
  'reconnect.buttonSession': 'Odaberi datoteku ponovno',
  'reconnect.defaultLabel': 'Prethodno umetnuta datoteka',

  'error.unrecognized': 'Nismo prepoznali taj unos. Pokušaj s izravnom poveznicom, <iframe> isječkom ili povuci/odaberi datoteku.',
  'error.readFailed': 'Nije moguće pročitati tu datoteku.',
  'error.saveFailed': 'Umetnuto, ali nije moguće spremiti za sljedeći put.',

  'settings.title': 'Postavke',
  'settings.open': 'Postavke',
  'settings.close': 'Zatvori postavke',
  'settings.theme': 'Tema',
  'settings.theme.light': 'Svijetla',
  'settings.theme.dark': 'Tamna',
  'settings.language': 'Jezik',
  'settings.windowLayout': 'Prozori',
  'settings.windowLayout.one': '1 prozor',
  'settings.windowLayout.two': '2 prozora (gornji i donji)',

  'slot.top': 'Gornji prozor',
  'slot.bottom': 'Donji prozor',
  'slot.divider': 'Povuci za promjenu veličine',

  'slide.replace': 'Zamijeni ovaj slajd',
  'slide.remove': 'Ukloni ovaj slajd',

  'settings.reconnectAll': 'Ponovno poveži sve datoteke',
  'settings.autoplaySpeed': 'Trajanje slajda',
  'settings.autoplaySpeed.seconds': '{n} s',
};

export default hr;
