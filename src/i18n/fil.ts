import type { TranslationKey } from './en';

const fil: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Magdagdag',
  'input.placeholder': 'I-paste ang link o <iframe> code',
  'input.placeholderReplace': 'I-paste ang link para palitan ang slide na ito',
  'emptyState.title': 'I-drag dito ang larawan, video, audio, o file',
  'emptyState.subtitle': 'I-click para pumili ng file, o mag-paste ng link sa itaas — mag-drop ng ilan nang sabay-sabay para gumawa ng slideshow',
  'clear.button': 'I-clear',

  'carousel.prev': 'Nakaraan',
  'carousel.next': 'Susunod',
  'carousel.play': 'I-play ang slideshow',
  'carousel.pause': 'I-pause ang slideshow',
  'carousel.goTo': 'Pumunta sa item {n}',

  'kind.image': 'Larawan',
  'kind.video': 'Video',
  'kind.audio': 'Audio',
  'kind.text': 'Text file',
  'kind.doc': 'Dokumento',
  'kind.iframe': 'Link',

  'preview.zoomHint': 'Mag-scroll para mag-zoom • i-drag para mag-pan',
  'preview.loopToggle': 'I-loop ang video',
  'preview.downloadFile': 'I-download ang file',
  'preview.openFile': 'Buksan ang file',

  'reconnect.hintHandle': 'Kailangang muling kumpirmahin ang access pagkatapos buksan ulit ang browser.',
  'reconnect.hintSession':
    'Hindi kayang panatilihin ng browser na ito ang reference sa mga lokal na file sa pagitan ng mga session — piliin ulit ito para makita ang preview.',
  'reconnect.buttonHandle': 'Ikonekta ulit ang file',
  'reconnect.buttonSession': 'Pumili ulit ng file',
  'reconnect.defaultLabel': 'Dating na-insert na file',

  'error.unrecognized': 'Hindi na-recognize ang input na iyon. Subukan ang direktang link, <iframe> snippet, o mag-drop/pumili ng file.',
  'error.readFailed': 'Hindi mabasa ang file na iyon.',
  'error.saveFailed': 'Na-insert, pero hindi ma-save para sa susunod na pagkakataon.',

  'settings.title': 'Mga Setting',
  'settings.open': 'Mga Setting',
  'settings.close': 'Isara ang mga setting',
  'settings.theme': 'Tema',
  'settings.theme.light': 'Maliwanag',
  'settings.theme.dark': 'Madilim',
  'settings.language': 'Wika',
  'settings.windowLayout': 'Mga Window',
  'settings.windowLayout.one': '1 window',
  'settings.windowLayout.two': '2 window (taas at baba)',

  'slot.top': 'Itaas na window',
  'slot.bottom': 'Ibabang window',
  'slot.divider': 'I-drag para baguhin ang laki',

  'slide.replace': 'Palitan ang slide na ito',
  'slide.remove': 'Alisin ang slide na ito',

  'settings.reconnectAll': 'Muling ikonekta ang lahat ng file',
  'settings.autoplaySpeed': 'Tagal ng slide',
  'settings.autoplaySpeed.seconds': '{n} seg',
};

export default fil;
