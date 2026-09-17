import type { TranslationKey } from './en';

const sw: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Ongeza mpya',
  'input.placeholder': 'Bandika kiungo au msimbo wa <iframe>',
  'input.placeholderReplace': 'Bandika kiungo ili kubadilisha slaidi hii',
  'emptyState.title': 'Buruta picha, video, sauti, au faili hapa',
  'emptyState.subtitle': 'Bofya kuchagua faili, au bandika kiungo hapo juu — dondosha kadhaa kwa wakati mmoja kuunda onyesho la slaidi',
  'clear.button': 'Futa',

  'carousel.prev': 'Iliyotangulia',
  'carousel.next': 'Inayofuata',
  'carousel.play': 'Cheza onyesho la slaidi',
  'carousel.pause': 'Simamisha onyesho la slaidi',
  'carousel.goTo': 'Nenda kwenye kipengele {n}',

  'kind.image': 'Picha',
  'kind.video': 'Video',
  'kind.audio': 'Sauti',
  'kind.text': 'Faili ya maandishi',
  'kind.doc': 'Hati',
  'kind.iframe': 'Kiungo',

  'preview.zoomHint': 'Sogeza ili kukuza • buruta ili kuhamisha',
  'preview.loopToggle': 'Rudia video',
  'preview.downloadFile': 'Pakua faili',
  'preview.openFile': 'Fungua faili',

  'reconnect.hintHandle': 'Ufikiaji unahitaji kuthibitishwa tena baada ya kufungua kivinjari upya.',
  'reconnect.hintSession':
    'Kivinjari hiki hakiwezi kuhifadhi rejeleo la faili za ndani kati ya vipindi — lichague tena ili kuonyesha hakiki.',
  'reconnect.buttonHandle': 'Unganisha faili tena',
  'reconnect.buttonSession': 'Chagua faili tena',
  'reconnect.defaultLabel': 'Faili iliyowekwa hapo awali',

  'error.unrecognized': 'Imeshindikana kutambua ulichoingiza. Jaribu kiungo cha moja kwa moja, kipande cha <iframe>, au dondosha/chagua faili.',
  'error.readFailed': 'Imeshindwa kusoma faili hiyo.',
  'error.saveFailed': 'Imewekwa, lakini imeshindwa kuhifadhiwa kwa ajili ya wakati ujao.',

  'settings.title': 'Mipangilio',
  'settings.open': 'Mipangilio',
  'settings.close': 'Funga mipangilio',
  'settings.theme': 'Mandhari',
  'settings.theme.light': 'Nyepesi',
  'settings.theme.dark': 'Nyeusi',
  'settings.language': 'Lugha',
  'settings.windowLayout': 'Madirisha',
  'settings.windowLayout.one': 'Dirisha 1',
  'settings.windowLayout.two': 'Madirisha 2 (juu na chini)',

  'slot.top': 'Dirisha la juu',
  'slot.bottom': 'Dirisha la chini',
  'slot.divider': 'Buruta ili kubadilisha ukubwa',

  'slide.replace': 'Badilisha slaidi hii',
  'slide.remove': 'Ondoa slaidi hii',

  'settings.reconnectAll': 'Unganisha tena faili zote',
  'settings.autoplaySpeed': 'Muda wa slaidi',
  'settings.autoplaySpeed.seconds': '{n} sek',
};

export default sw;
