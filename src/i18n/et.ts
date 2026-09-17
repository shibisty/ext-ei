import type { TranslationKey } from './en';

const et: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Lisa uus',
  'input.placeholder': 'Kleebi link või <iframe> kood',
  'input.placeholderReplace': 'Kleebi link, et asendada see slaid',
  'emptyState.title': 'Lohista siia pilt, video, heli või fail',
  'emptyState.subtitle': 'Klõpsa faili valimiseks või kleebi link üleval — lohista korraga mitu, et luua slaidiseanss',
  'clear.button': 'Tühjenda',

  'carousel.prev': 'Eelmine',
  'carousel.next': 'Järgmine',
  'carousel.play': 'Käivita slaidiseanss',
  'carousel.pause': 'Peata slaidiseanss',
  'carousel.goTo': 'Mine üksuse {n} juurde',

  'kind.image': 'Pilt',
  'kind.video': 'Video',
  'kind.audio': 'Heli',
  'kind.text': 'Tekstifail',
  'kind.doc': 'Dokument',
  'kind.iframe': 'Link',

  'preview.zoomHint': 'Kerimine suumib • lohistamine liigutab',
  'preview.loopToggle': 'Video kordamine',
  'preview.downloadFile': 'Laadi fail alla',
  'preview.openFile': 'Ava fail',

  'reconnect.hintHandle': 'Pärast brauseri uuesti avamist tuleb juurdepääs uuesti kinnitada.',
  'reconnect.hintSession':
    'See brauser ei suuda säilitada viidet kohalikele failidele seansside vahel — vali see uuesti, et eelvaadet näha.',
  'reconnect.buttonHandle': 'Ühenda fail uuesti',
  'reconnect.buttonSession': 'Vali fail uuesti',
  'reconnect.defaultLabel': 'Varem lisatud fail',

  'error.unrecognized': 'Sisendit ei õnnestunud tuvastada. Proovi otselinki, <iframe> koodijuppi või lohista/vali fail.',
  'error.readFailed': 'Faili ei õnnestunud lugeda.',
  'error.saveFailed': 'Lisatud, kuid ei õnnestunud salvestada järgmiseks korraks.',

  'settings.title': 'Seaded',
  'settings.open': 'Seaded',
  'settings.close': 'Sulge seaded',
  'settings.theme': 'Teema',
  'settings.theme.light': 'Hele',
  'settings.theme.dark': 'Tume',
  'settings.language': 'Keel',
  'settings.windowLayout': 'Aknad',
  'settings.windowLayout.one': '1 aken',
  'settings.windowLayout.two': '2 akent (üleval ja all)',

  'slot.top': 'Ülemine aken',
  'slot.bottom': 'Alumine aken',
  'slot.divider': 'Lohista suuruse muutmiseks',

  'slide.replace': 'Asenda see slaid',
  'slide.remove': 'Eemalda see slaid',

  'settings.reconnectAll': 'Ühenda kõik failid uuesti',
  'settings.autoplaySpeed': 'Slaidi kestus',
  'settings.autoplaySpeed.seconds': '{n} s',
};

export default et;
