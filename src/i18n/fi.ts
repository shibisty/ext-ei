import type { TranslationKey } from './en';

const fi: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Lisää uusi',
  'input.placeholder': 'Liitä linkki tai <iframe>-koodi',
  'input.placeholderReplace': 'Liitä linkki korvataksesi tämän dian',
  'emptyState.title': 'Vedä tähän kuva, video, ääni tai tiedosto',
  'emptyState.subtitle': 'Napsauta valitaksesi tiedoston, tai liitä linkki yllä — pudota useita kerralla luodaksesi diaesityksen',
  'clear.button': 'Tyhjennä',

  'carousel.prev': 'Edellinen',
  'carousel.next': 'Seuraava',
  'carousel.play': 'Toista diaesitys',
  'carousel.pause': 'Keskeytä diaesitys',
  'carousel.goTo': 'Siirry kohteeseen {n}',

  'kind.image': 'Kuva',
  'kind.video': 'Video',
  'kind.audio': 'Ääni',
  'kind.text': 'Tekstitiedosto',
  'kind.doc': 'Asiakirja',
  'kind.iframe': 'Linkki',

  'preview.zoomHint': 'Vieritä lähentääksesi • vedä liikuttaaksesi',
  'preview.loopToggle': 'Toista videota silmukassa',
  'preview.downloadFile': 'Lataa tiedosto',
  'preview.openFile': 'Avaa tiedosto',

  'reconnect.hintHandle': 'Käyttöoikeus on vahvistettava uudelleen selaimen uudelleenkäynnistyksen jälkeen.',
  'reconnect.hintSession':
    'Tämä selain ei voi säilyttää viittausta paikallisiin tiedostoihin istuntojen välillä — valitse se uudelleen nähdäksesi esikatselun.',
  'reconnect.buttonHandle': 'Yhdistä tiedosto uudelleen',
  'reconnect.buttonSession': 'Valitse tiedosto uudelleen',
  'reconnect.defaultLabel': 'Aiemmin lisätty tiedosto',

  'error.unrecognized': 'Syötettä ei tunnistettu. Kokeile suoraa linkkiä, <iframe>-katkelmaa tai pudota/valitse tiedosto.',
  'error.readFailed': 'Tiedostoa ei voitu lukea.',
  'error.saveFailed': 'Lisätty, mutta ei voitu tallentaa seuraavaa kertaa varten.',

  'settings.title': 'Asetukset',
  'settings.open': 'Asetukset',
  'settings.close': 'Sulje asetukset',
  'settings.theme': 'Teema',
  'settings.theme.light': 'Vaalea',
  'settings.theme.dark': 'Tumma',
  'settings.language': 'Kieli',
  'settings.windowLayout': 'Ikkunat',
  'settings.windowLayout.one': '1 ikkuna',
  'settings.windowLayout.two': '2 ikkunaa (ylä ja ala)',

  'slot.top': 'Yläikkuna',
  'slot.bottom': 'Alaikkuna',
  'slot.divider': 'Vedä muuttaaksesi kokoa',

  'slide.replace': 'Korvaa tämä dia',
  'slide.remove': 'Poista tämä dia',

  'settings.reconnectAll': 'Yhdistä kaikki tiedostot uudelleen',
  'settings.autoplaySpeed': 'Dian kesto',
  'settings.autoplaySpeed.seconds': '{n} s',
};

export default fi;
