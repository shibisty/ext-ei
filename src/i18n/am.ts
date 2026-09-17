import type { TranslationKey } from './en';

const am: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'አዲስ ጨምር',
  'input.placeholder': 'አገናኝ ወይም <iframe> ኮድ ለጥፍ',
  'input.placeholderReplace': 'ይህን ስላይድ ለመተካት አገናኝ ለጥፍ',
  'emptyState.title': 'ምስል፣ ቪዲዮ፣ ኦዲዮ ወይም ፋይል እዚህ ይጎትቱ',
  'emptyState.subtitle': 'ፋይል ለመምረጥ ጠቅ ያድርጉ፣ ወይም ከላይ አገናኝ ይለጥፉ — ስላይድ ትርኢት ለመፍጠር ብዙ ፋይሎችን በአንድ ጊዜ ይጣሉ',
  'clear.button': 'አጽዳ',

  'carousel.prev': 'ወደኋላ',
  'carousel.next': 'ወደፊት',
  'carousel.play': 'ስላይድ ትርኢት አጫውት',
  'carousel.pause': 'ስላይድ ትርኢት አቁም',
  'carousel.goTo': 'ወደ ንጥል {n} ሂድ',

  'kind.image': 'ምስል',
  'kind.video': 'ቪዲዮ',
  'kind.audio': 'ኦዲዮ',
  'kind.text': 'የጽሑፍ ፋይል',
  'kind.doc': 'ሰነድ',
  'kind.iframe': 'አገናኝ',

  'preview.zoomHint': 'ለማጉላት ያሸብልሉ • ለማንቀሳቀስ ይጎትቱ',
  'preview.loopToggle': 'ቪዲዮን ድገም',
  'preview.downloadFile': 'ፋይል አውርድ',
  'preview.openFile': 'ፋይል ክፈት',

  'reconnect.hintHandle': 'አሳሹን እንደገና ከከፈቱ በኋላ መዳረሻ እንደገና መረጋገጥ አለበት።',
  'reconnect.hintSession':
    'ይህ አሳሽ በክፍለ-ጊዜዎች መካከል ለአካባቢያዊ ፋይሎች ማጣቀሻ ማቆየት አይችልም — ለቅድመ-እይታ እንደገና ይምረጡት።',
  'reconnect.buttonHandle': 'ፋይል እንደገና አገናኝ',
  'reconnect.buttonSession': 'ፋይል እንደገና ይምረጡ',
  'reconnect.defaultLabel': 'ቀደም ሲል የገባ ፋይል',

  'error.unrecognized': 'ግቤቱን መለየት አልተቻለም። ቀጥተኛ አገናኝ፣ <iframe> ኮድ ይሞክሩ፣ ወይም ፋይል ይጣሉ/ይምረጡ።',
  'error.readFailed': 'ይህን ፋይል ማንበብ አልተቻለም።',
  'error.saveFailed': 'ገብቷል፣ ነገር ግን ለቀጣይ ጊዜ ማስቀመጥ አልተቻለም።',

  'settings.title': 'ቅንብሮች',
  'settings.open': 'ቅንብሮች',
  'settings.close': 'ቅንብሮችን ዝጋ',
  'settings.theme': 'ገጽታ',
  'settings.theme.light': 'ብሩህ',
  'settings.theme.dark': 'ጨለማ',
  'settings.language': 'ቋንቋ',
  'settings.windowLayout': 'መስኮቶች',
  'settings.windowLayout.one': '1 መስኮት',
  'settings.windowLayout.two': '2 መስኮቶች (የላይ እና የታች)',

  'slot.top': 'የላይኛው መስኮት',
  'slot.bottom': 'የታችኛው መስኮት',
  'slot.divider': 'መጠን ለመቀየር ይጎትቱ',

  'slide.replace': 'ይህን ስላይድ ተካ',
  'slide.remove': 'ይህን ስላይድ አስወግድ',

  'settings.reconnectAll': 'ሁሉንም ፋይሎች እንደገና ያገናኙ',
  'settings.autoplaySpeed': 'የስላይድ ቆይታ',
  'settings.autoplaySpeed.seconds': '{n} ሰከንድ',
};

export default am;
