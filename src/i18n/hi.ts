import type { TranslationKey } from './en';

const hi: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'नया जोड़ें',
  'input.placeholder': 'लिंक या <iframe> कोड पेस्ट करें',
  'input.placeholderReplace': 'इस स्लाइड को बदलने के लिए लिंक पेस्ट करें',
  'emptyState.title': 'यहाँ इमेज, वीडियो, ऑडियो या फ़ाइल खींचें',
  'emptyState.subtitle': 'फ़ाइल चुनने के लिए क्लिक करें, या ऊपर लिंक पेस्ट करें — स्लाइडशो बनाने के लिए एक साथ कई फ़ाइलें छोड़ें',
  'clear.button': 'साफ़ करें',

  'carousel.prev': 'पिछला',
  'carousel.next': 'अगला',
  'carousel.play': 'स्लाइडशो चलाएं',
  'carousel.pause': 'स्लाइडशो रोकें',
  'carousel.goTo': 'आइटम {n} पर जाएं',

  'kind.image': 'इमेज',
  'kind.video': 'वीडियो',
  'kind.audio': 'ऑडियो',
  'kind.text': 'टेक्स्ट फ़ाइल',
  'kind.doc': 'दस्तावेज़',
  'kind.iframe': 'लिंक',

  'preview.zoomHint': 'ज़ूम के लिए स्क्रॉल करें • घुमाने के लिए खींचें',
  'preview.loopToggle': 'वीडियो लूप करें',
  'preview.downloadFile': 'फ़ाइल डाउनलोड करें',
  'preview.openFile': 'फ़ाइल खोलें',

  'reconnect.hintHandle': 'ब्राउज़र फिर से खोलने के बाद एक्सेस की दोबारा पुष्टि करनी होगी।',
  'reconnect.hintSession':
    'यह ब्राउज़र सेशन के बीच लोकल फ़ाइलों का संदर्भ नहीं रख सकता — पूर्वावलोकन के लिए फ़ाइल फिर से चुनें।',
  'reconnect.buttonHandle': 'फ़ाइल फिर से कनेक्ट करें',
  'reconnect.buttonSession': 'फ़ाइल फिर से चुनें',
  'reconnect.defaultLabel': 'पहले जोड़ी गई फ़ाइल',

  'error.unrecognized': 'उस इनपुट को पहचाना नहीं जा सका। सीधा लिंक, <iframe> स्निपेट आज़माएं, या फ़ाइल छोड़ें/चुनें।',
  'error.readFailed': 'वह फ़ाइल पढ़ी नहीं जा सकी।',
  'error.saveFailed': 'जोड़ा गया, लेकिन अगली बार के लिए सहेजा नहीं जा सका।',

  'settings.title': 'सेटिंग्स',
  'settings.open': 'सेटिंग्स',
  'settings.close': 'सेटिंग्स बंद करें',
  'settings.theme': 'थीम',
  'settings.theme.light': 'हल्का',
  'settings.theme.dark': 'गहरा',
  'settings.language': 'भाषा',
  'settings.windowLayout': 'विंडोज़',
  'settings.windowLayout.one': '1 विंडो',
  'settings.windowLayout.two': '2 विंडो (ऊपर और नीचे)',

  'slot.top': 'ऊपरी विंडो',
  'slot.bottom': 'निचली विंडो',
  'slot.divider': 'आकार बदलने के लिए खींचें',

  'slide.replace': 'यह स्लाइड बदलें',
  'slide.remove': 'यह स्लाइड हटाएं',

  'settings.reconnectAll': 'सभी फ़ाइलें फिर से कनेक्ट करें',
  'settings.autoplaySpeed': 'स्लाइड अवधि',
  'settings.autoplaySpeed.seconds': '{n} सेकंड',
};

export default hi;
