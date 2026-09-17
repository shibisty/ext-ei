import type { TranslationKey } from './en';

const ml: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'പുതിയത് ചേർക്കുക',
  'input.placeholder': 'ഒരു ലിങ്ക് അല്ലെങ്കിൽ <iframe> കോഡ് പേസ്റ്റ് ചെയ്യുക',
  'input.placeholderReplace': 'ഈ സ്ലൈഡ് മാറ്റാൻ ഒരു ലിങ്ക് പേസ്റ്റ് ചെയ്യുക',
  'emptyState.title': 'ഒരു ചിത്രം, വീഡിയോ, ഓഡിയോ, അല്ലെങ്കിൽ ഫയൽ ഇവിടെ വലിച്ചിടുക',
  'emptyState.subtitle':
    'ഫയൽ തിരഞ്ഞെടുക്കാൻ ക്ലിക്ക് ചെയ്യുക, അല്ലെങ്കിൽ മുകളിൽ ഒരു ലിങ്ക് പേസ്റ്റ് ചെയ്യുക — സ്ലൈഡ്ഷോ ഉണ്ടാക്കാൻ ഒന്നിലധികം ഒരുമിച്ച് വലിച്ചിടുക',
  'clear.button': 'മായ്ക്കുക',

  'carousel.prev': 'മുമ്പത്തേത്',
  'carousel.next': 'അടുത്തത്',
  'carousel.play': 'സ്ലൈഡ്ഷോ പ്ലേ ചെയ്യുക',
  'carousel.pause': 'സ്ലൈഡ്ഷോ താൽക്കാലികമായി നിർത്തുക',
  'carousel.goTo': 'ഇനം {n} ലേക്ക് പോകുക',

  'kind.image': 'ചിത്രം',
  'kind.video': 'വീഡിയോ',
  'kind.audio': 'ഓഡിയോ',
  'kind.text': 'ടെക്സ്റ്റ് ഫയൽ',
  'kind.doc': 'ഡോക്യുമെന്റ്',
  'kind.iframe': 'ലിങ്ക്',

  'preview.zoomHint': 'സൂം ചെയ്യാൻ സ്ക്രോൾ ചെയ്യുക • നീക്കാൻ വലിച്ചിടുക',
  'preview.loopToggle': 'വീഡിയോ ലൂപ്പ് ചെയ്യുക',
  'preview.downloadFile': 'ഫയൽ ഡൗൺലോഡ് ചെയ്യുക',
  'preview.openFile': 'ഫയൽ തുറക്കുക',

  'reconnect.hintHandle': 'ബ്രൗസർ വീണ്ടും തുറന്നതിന് ശേഷം ആക്‌സസ് വീണ്ടും സ്ഥിരീകരിക്കേണ്ടതുണ്ട്.',
  'reconnect.hintSession':
    'സെഷനുകൾക്കിടയിൽ പ്രാദേശിക ഫയലുകളിലേക്കുള്ള റഫറൻസ് ഈ ബ്രൗസറിന് നിലനിർത്താൻ കഴിയില്ല — വീണ്ടും പ്രിവ്യൂ ചെയ്യാൻ അത് വീണ്ടും തിരഞ്ഞെടുക്കുക.',
  'reconnect.buttonHandle': 'ഫയൽ വീണ്ടും കണക്റ്റ് ചെയ്യുക',
  'reconnect.buttonSession': 'ഫയൽ വീണ്ടും തിരഞ്ഞെടുക്കുക',
  'reconnect.defaultLabel': 'നേരത്തെ ചേർത്ത ഫയൽ',

  'error.unrecognized': 'നൽകിയത് തിരിച്ചറിയാൻ കഴിഞ്ഞില്ല. ഒരു നേരിട്ടുള്ള ലിങ്ക്, <iframe> കോഡ്, അല്ലെങ്കിൽ ഒരു ഫയൽ വലിച്ചിടുകയോ തിരഞ്ഞെടുക്കുകയോ ചെയ്യുക.',
  'error.readFailed': 'ഈ ഫയൽ വായിക്കാൻ കഴിഞ്ഞില്ല.',
  'error.saveFailed': 'ചേർത്തു, പക്ഷേ അടുത്ത തവണത്തേക്ക് സേവ് ചെയ്യാൻ കഴിഞ്ഞില്ല.',

  'settings.title': 'ക്രമീകരണങ്ങൾ',
  'settings.open': 'ക്രമീകരണങ്ങൾ',
  'settings.close': 'ക്രമീകരണങ്ങൾ അടയ്ക്കുക',
  'settings.theme': 'തീം',
  'settings.theme.light': 'ലൈറ്റ്',
  'settings.theme.dark': 'ഡാർക്ക്',
  'settings.language': 'ഭാഷ',
  'settings.windowLayout': 'വിൻഡോകൾ',
  'settings.windowLayout.one': '1 വിൻഡോ',
  'settings.windowLayout.two': '2 വിൻഡോകൾ (മുകളിലും താഴെയും)',

  'slot.top': 'മുകളിലെ വിൻഡോ',
  'slot.bottom': 'താഴെയുള്ള വിൻഡോ',
  'slot.divider': 'വലുപ്പം മാറ്റാൻ വലിച്ചിടുക',

  'slide.replace': 'ഈ സ്ലൈഡ് മാറ്റുക',
  'slide.remove': 'ഈ സ്ലൈഡ് നീക്കം ചെയ്യുക',

  'settings.reconnectAll': 'എല്ലാ ഫയലുകളും വീണ്ടും ബന്ധിപ്പിക്കുക',
  'settings.autoplaySpeed': 'സ്ലൈഡ് ദൈർഘ്യം',
  'settings.autoplaySpeed.seconds': '{n} സെ',
};

export default ml;
