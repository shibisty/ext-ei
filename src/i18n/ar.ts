import type { TranslationKey } from './en';

const ar: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'إضافة جديد',
  'input.placeholder': 'الصق رابطًا أو كود <iframe>',
  'input.placeholderReplace': 'الصق رابطًا لاستبدال هذه الشريحة',
  'emptyState.title': 'اسحب صورة أو فيديو أو صوتًا أو ملفًا إلى هنا',
  'emptyState.subtitle': 'انقر لاختيار ملف، أو الصق رابطًا أعلاه — أفلت عدة ملفات دفعة واحدة لإنشاء عرض شرائح',
  'clear.button': 'مسح',

  'carousel.prev': 'السابق',
  'carousel.next': 'التالي',
  'carousel.play': 'تشغيل العرض',
  'carousel.pause': 'إيقاف العرض مؤقتًا',
  'carousel.goTo': 'الانتقال إلى العنصر {n}',

  'kind.image': 'صورة',
  'kind.video': 'فيديو',
  'kind.audio': 'صوت',
  'kind.text': 'ملف نصي',
  'kind.doc': 'مستند',
  'kind.iframe': 'رابط',

  'preview.zoomHint': 'مرّر للتكبير • اسحب للتحريك',
  'preview.loopToggle': 'تكرار الفيديو',
  'preview.downloadFile': 'تنزيل الملف',
  'preview.openFile': 'فتح الملف',

  'reconnect.hintHandle': 'يجب إعادة تأكيد الوصول بعد إعادة فتح المتصفح.',
  'reconnect.hintSession':
    'لا يمكن لهذا المتصفح الاحتفاظ بمرجع للملفات المحلية بين الجلسات — أعد اختياره للمعاينة مرة أخرى.',
  'reconnect.buttonHandle': 'إعادة الاتصال بالملف',
  'reconnect.buttonSession': 'اختيار الملف مجددًا',
  'reconnect.defaultLabel': 'الملف المُدرج سابقًا',

  'error.unrecognized': 'تعذّر التعرف على المدخل. جرّب رابطًا مباشرًا، أو كود <iframe>، أو أفلت/اختر ملفًا.',
  'error.readFailed': 'تعذّرت قراءة هذا الملف.',
  'error.saveFailed': 'تم الإدراج، لكن تعذّر الحفظ للمرة القادمة.',

  'settings.title': 'الإعدادات',
  'settings.open': 'الإعدادات',
  'settings.close': 'إغلاق الإعدادات',
  'settings.theme': 'المظهر',
  'settings.theme.light': 'فاتح',
  'settings.theme.dark': 'داكن',
  'settings.language': 'اللغة',
  'settings.windowLayout': 'النوافذ',
  'settings.windowLayout.one': 'نافذة واحدة',
  'settings.windowLayout.two': 'نافذتان (علوية وسفلية)',

  'slot.top': 'النافذة العلوية',
  'slot.bottom': 'النافذة السفلية',
  'slot.divider': 'اسحب لتغيير الحجم',

  'slide.replace': 'استبدال هذه الشريحة',
  'slide.remove': 'إزالة هذه الشريحة',

  'settings.reconnectAll': 'إعادة الاتصال بجميع الملفات',
  'settings.autoplaySpeed': 'مدة الشريحة',
  'settings.autoplaySpeed.seconds': '{n} ث',
};

export default ar;
