import type { TranslationKey } from './en';

const he: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'הוספה חדשה',
  'input.placeholder': 'הדבק קישור או קוד <iframe>',
  'input.placeholderReplace': 'הדבק קישור כדי להחליף את השקופית הזו',
  'emptyState.title': 'גרור לכאן תמונה, וידאו, אודיו או קובץ',
  'emptyState.subtitle': 'לחץ לבחירת קובץ, או הדבק קישור למעלה — גרור כמה קבצים בבת אחת כדי ליצור מצגת שקופיות',
  'clear.button': 'נקה',

  'carousel.prev': 'הקודם',
  'carousel.next': 'הבא',
  'carousel.play': 'הפעל מצגת',
  'carousel.pause': 'השהה מצגת',
  'carousel.goTo': 'עבור לפריט {n}',

  'kind.image': 'תמונה',
  'kind.video': 'וידאו',
  'kind.audio': 'אודיו',
  'kind.text': 'קובץ טקסט',
  'kind.doc': 'מסמך',
  'kind.iframe': 'קישור',

  'preview.zoomHint': 'גלול להתמקדות • גרור להזזה',
  'preview.loopToggle': 'לולאת וידאו',
  'preview.downloadFile': 'הורד קובץ',
  'preview.openFile': 'פתח קובץ',

  'reconnect.hintHandle': 'יש לאשר מחדש את הגישה לאחר פתיחה מחדש של הדפדפן.',
  'reconnect.hintSession':
    'דפדפן זה לא יכול לשמור הפניה לקבצים מקומיים בין הפעלות — בחר את הקובץ מחדש כדי לתצוגה מקדימה שוב.',
  'reconnect.buttonHandle': 'חבר קובץ מחדש',
  'reconnect.buttonSession': 'בחר קובץ שוב',
  'reconnect.defaultLabel': 'קובץ שהוכנס בעבר',

  'error.unrecognized': 'לא ניתן היה לזהות את הקלט. נסה קישור ישיר, קטע קוד <iframe>, או גרור/בחר קובץ.',
  'error.readFailed': 'לא ניתן היה לקרוא את הקובץ הזה.',
  'error.saveFailed': 'הוכנס, אך לא ניתן היה לשמור לפעם הבאה.',

  'settings.title': 'הגדרות',
  'settings.open': 'הגדרות',
  'settings.close': 'סגור הגדרות',
  'settings.theme': 'ערכת נושא',
  'settings.theme.light': 'בהיר',
  'settings.theme.dark': 'כהה',
  'settings.language': 'שפה',
  'settings.windowLayout': 'חלונות',
  'settings.windowLayout.one': 'חלון אחד',
  'settings.windowLayout.two': '2 חלונות (עליון ותחתון)',

  'slot.top': 'חלון עליון',
  'slot.bottom': 'חלון תחתון',
  'slot.divider': 'גרור לשינוי גודל',

  'slide.replace': 'החלף שקופית זו',
  'slide.remove': 'הסר שקופית זו',

  'settings.reconnectAll': 'התחבר מחדש לכל הקבצים',
  'settings.autoplaySpeed': 'משך השקופית',
  'settings.autoplaySpeed.seconds': '{n} שנ׳',
};

export default he;
