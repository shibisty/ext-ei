import type { TranslationKey } from './en';

const kn: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'ಹೊಸದನ್ನು ಸೇರಿಸಿ',
  'input.placeholder': 'ಲಿಂಕ್ ಅಥವಾ <iframe> ಕೋಡ್ ಅಂಟಿಸಿ',
  'input.placeholderReplace': 'ಈ ಸ್ಲೈಡ್ ಬದಲಾಯಿಸಲು ಲಿಂಕ್ ಅಂಟಿಸಿ',
  'emptyState.title': 'ಇಲ್ಲಿ ಚಿತ್ರ, ವೀಡಿಯೊ, ಆಡಿಯೊ ಅಥವಾ ಫೈಲ್ ಎಳೆಯಿರಿ',
  'emptyState.subtitle': 'ಫೈಲ್ ಆಯ್ಕೆ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ, ಅಥವಾ ಮೇಲೆ ಲಿಂಕ್ ಅಂಟಿಸಿ — ಸ್ಲೈಡ್‌ಶೋ ರಚಿಸಲು ಹಲವಾರು ಫೈಲ್‌ಗಳನ್ನು ಒಟ್ಟಿಗೆ ಬಿಡಿ',
  'clear.button': 'ಅಳಿಸಿ',

  'carousel.prev': 'ಹಿಂದಿನದು',
  'carousel.next': 'ಮುಂದಿನದು',
  'carousel.play': 'ಸ್ಲೈಡ್‌ಶೋ ಪ್ಲೇ ಮಾಡಿ',
  'carousel.pause': 'ಸ್ಲೈಡ್‌ಶೋ ವಿರಾಮಗೊಳಿಸಿ',
  'carousel.goTo': 'ಐಟಂ {n} ಗೆ ಹೋಗಿ',

  'kind.image': 'ಚಿತ್ರ',
  'kind.video': 'ವೀಡಿಯೊ',
  'kind.audio': 'ಆಡಿಯೊ',
  'kind.text': 'ಪಠ್ಯ ಫೈಲ್',
  'kind.doc': 'ದಾಖಲೆ',
  'kind.iframe': 'ಲಿಂಕ್',

  'preview.zoomHint': 'ಝೂಮ್ ಮಾಡಲು ಸ್ಕ್ರಾಲ್ ಮಾಡಿ • ಸರಿಸಲು ಎಳೆಯಿರಿ',
  'preview.loopToggle': 'ವೀಡಿಯೊ ಲೂಪ್ ಮಾಡಿ',
  'preview.downloadFile': 'ಫೈಲ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
  'preview.openFile': 'ಫೈಲ್ ತೆರೆಯಿರಿ',

  'reconnect.hintHandle': 'ಬ್ರೌಸರ್ ಅನ್ನು ಮತ್ತೆ ತೆರೆದ ನಂತರ ಪ್ರವೇಶವನ್ನು ಮರುದೃಢೀಕರಿಸಬೇಕಾಗುತ್ತದೆ.',
  'reconnect.hintSession':
    'ಈ ಬ್ರೌಸರ್ ಸೆಷನ್‌ಗಳ ನಡುವೆ ಸ್ಥಳೀಯ ಫೈಲ್‌ಗಳ ಉಲ್ಲೇಖವನ್ನು ಉಳಿಸಿಕೊಳ್ಳಲು ಸಾಧ್ಯವಿಲ್ಲ — ಪೂರ್ವವೀಕ್ಷಣೆಗೆ ಫೈಲ್ ಅನ್ನು ಮತ್ತೆ ಆಯ್ಕೆಮಾಡಿ.',
  'reconnect.buttonHandle': 'ಫೈಲ್ ಮರುಸಂಪರ್ಕಿಸಿ',
  'reconnect.buttonSession': 'ಫೈಲ್ ಮತ್ತೆ ಆಯ್ಕೆಮಾಡಿ',
  'reconnect.defaultLabel': 'ಈ ಹಿಂದೆ ಸೇರಿಸಿದ ಫೈಲ್',

  'error.unrecognized': 'ಆ ಇನ್‌ಪುಟ್ ಅನ್ನು ಗುರುತಿಸಲಾಗಲಿಲ್ಲ. ನೇರ ಲಿಂಕ್, <iframe> ಸ್ನಿಪ್ಪೆಟ್ ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ ಫೈಲ್ ಬಿಡಿ/ಆಯ್ಕೆಮಾಡಿ.',
  'error.readFailed': 'ಆ ಫೈಲ್ ಅನ್ನು ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
  'error.saveFailed': 'ಸೇರಿಸಲಾಗಿದೆ, ಆದರೆ ಮುಂದಿನ ಬಾರಿಗೆ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',

  'settings.title': 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
  'settings.open': 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
  'settings.close': 'ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಮುಚ್ಚಿ',
  'settings.theme': 'ಥೀಮ್',
  'settings.theme.light': 'ಲೈಟ್',
  'settings.theme.dark': 'ಡಾರ್ಕ್',
  'settings.language': 'ಭಾಷೆ',
  'settings.windowLayout': 'ವಿಂಡೋಗಳು',
  'settings.windowLayout.one': '1 ವಿಂಡೋ',
  'settings.windowLayout.two': '2 ವಿಂಡೋಗಳು (ಮೇಲೆ ಮತ್ತು ಕೆಳಗೆ)',

  'slot.top': 'ಮೇಲಿನ ವಿಂಡೋ',
  'slot.bottom': 'ಕೆಳಗಿನ ವಿಂಡೋ',
  'slot.divider': 'ಗಾತ್ರ ಬದಲಾಯಿಸಲು ಎಳೆಯಿರಿ',

  'slide.replace': 'ಈ ಸ್ಲೈಡ್ ಬದಲಾಯಿಸಿ',
  'slide.remove': 'ಈ ಸ್ಲೈಡ್ ತೆಗೆದುಹಾಕಿ',

  'settings.reconnectAll': 'ಎಲ್ಲಾ ಫೈಲ್‌ಗಳನ್ನು ಮರುಸಂಪರ್ಕಿಸಿ',
  'settings.autoplaySpeed': 'ಸ್ಲೈಡ್ ಅವಧಿ',
  'settings.autoplaySpeed.seconds': '{n} ಸೆ',
};

export default kn;
