import type { TranslationKey } from './en';

const lv: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Pievienot jaunu',
  'input.placeholder': 'Ielīmējiet saiti vai <iframe> kodu',
  'input.placeholderReplace': 'Ielīmējiet saiti, lai aizstātu šo slaidu',
  'emptyState.title': 'Ievelciet šeit attēlu, video, audio vai failu',
  'emptyState.subtitle':
    'Noklikšķiniet, lai izvēlētos failu, vai ielīmējiet saiti augstāk — ievelciet vairākus uzreiz, lai izveidotu slaidrādi',
  'clear.button': 'Notīrīt',

  'carousel.prev': 'Iepriekšējais',
  'carousel.next': 'Nākamais',
  'carousel.play': 'Sākt slaidrādi',
  'carousel.pause': 'Apturēt slaidrādi',
  'carousel.goTo': 'Pāriet uz elementu {n}',

  'kind.image': 'Attēls',
  'kind.video': 'Video',
  'kind.audio': 'Audio',
  'kind.text': 'Teksta fails',
  'kind.doc': 'Dokuments',
  'kind.iframe': 'Saite',

  'preview.zoomHint': 'Ritiniet, lai tuvinātu • velciet, lai pārvietotu',
  'preview.loopToggle': 'Atkārtot video',
  'preview.downloadFile': 'Lejupielādēt failu',
  'preview.openFile': 'Atvērt failu',

  'reconnect.hintHandle': 'Pēc pārlūkprogrammas atkārtotas atvēršanas piekļuve jāapstiprina no jauna.',
  'reconnect.hintSession':
    'Šī pārlūkprogramma nevar saglabāt atsauci uz lokālajiem failiem starp sesijām — atlasiet failu vēlreiz, lai to atkal priekšskatītu.',
  'reconnect.buttonHandle': 'Atkārtoti savienot failu',
  'reconnect.buttonSession': 'Izvēlēties failu vēlreiz',
  'reconnect.defaultLabel': 'Iepriekš ievietotais fails',

  'error.unrecognized': 'Neizdevās atpazīt ievadīto. Mēģiniet tiešu saiti, <iframe> kodu vai ievelciet/izvēlieties failu.',
  'error.readFailed': 'Neizdevās nolasīt šo failu.',
  'error.saveFailed': 'Ievietots, bet neizdevās saglabāt nākamajai reizei.',

  'settings.title': 'Iestatījumi',
  'settings.open': 'Iestatījumi',
  'settings.close': 'Aizvērt iestatījumus',
  'settings.theme': 'Tēma',
  'settings.theme.light': 'Gaiša',
  'settings.theme.dark': 'Tumša',
  'settings.language': 'Valoda',
  'settings.windowLayout': 'Logi',
  'settings.windowLayout.one': '1 logs',
  'settings.windowLayout.two': '2 logi (augšā un apakšā)',

  'slot.top': 'Augšējais logs',
  'slot.bottom': 'Apakšējais logs',
  'slot.divider': 'Velciet, lai mainītu izmēru',

  'slide.replace': 'Aizstāt šo slaidu',
  'slide.remove': 'Noņemt šo slaidu',

  'settings.reconnectAll': 'Atkārtoti savienot visus failus',
  'settings.autoplaySpeed': 'Slaida ilgums',
  'settings.autoplaySpeed.seconds': '{n} s',
};

export default lv;
