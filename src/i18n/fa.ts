import type { TranslationKey } from './en';

const fa: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'افزودن جدید',
  'input.placeholder': 'پیوند یا کد <iframe> را جای‌گذاری کنید',
  'input.placeholderReplace': 'برای جایگزینی این اسلاید یک پیوند جای‌گذاری کنید',
  'emptyState.title': 'یک تصویر، ویدیو، صدا یا فایل را اینجا بکشید',
  'emptyState.subtitle': 'برای انتخاب فایل کلیک کنید، یا پیوندی را در بالا جای‌گذاری کنید — چند مورد را همزمان رها کنید تا اسلایدشو بسازید',
  'clear.button': 'پاک کردن',

  'carousel.prev': 'قبلی',
  'carousel.next': 'بعدی',
  'carousel.play': 'پخش اسلایدشو',
  'carousel.pause': 'توقف اسلایدشو',
  'carousel.goTo': 'رفتن به مورد {n}',

  'kind.image': 'تصویر',
  'kind.video': 'ویدیو',
  'kind.audio': 'صدا',
  'kind.text': 'فایل متنی',
  'kind.doc': 'سند',
  'kind.iframe': 'پیوند',

  'preview.zoomHint': 'برای بزرگ‌نمایی اسکرول کنید • برای جابه‌جایی بکشید',
  'preview.loopToggle': 'تکرار ویدیو',
  'preview.downloadFile': 'دانلود فایل',
  'preview.openFile': 'باز کردن فایل',

  'reconnect.hintHandle': 'پس از باز کردن دوباره مرورگر، باید دسترسی را دوباره تأیید کنید.',
  'reconnect.hintSession':
    'این مرورگر نمی‌تواند ارجاع به فایل‌های محلی را بین نشست‌ها حفظ کند — برای مشاهدهٔ دوبارهٔ پیش‌نمایش، آن را دوباره انتخاب کنید.',
  'reconnect.buttonHandle': 'اتصال مجدد فایل',
  'reconnect.buttonSession': 'انتخاب دوباره فایل',
  'reconnect.defaultLabel': 'فایل قبلاً درج‌شده',

  'error.unrecognized': 'این ورودی قابل‌شناسایی نبود. یک پیوند مستقیم، قطعه‌کد <iframe> یا رها کردن/انتخاب یک فایل را امتحان کنید.',
  'error.readFailed': 'خواندن این فایل ممکن نشد.',
  'error.saveFailed': 'درج شد، اما ذخیره‌سازی برای دفعهٔ بعد ممکن نشد.',

  'settings.title': 'تنظیمات',
  'settings.open': 'تنظیمات',
  'settings.close': 'بستن تنظیمات',
  'settings.theme': 'پوسته',
  'settings.theme.light': 'روشن',
  'settings.theme.dark': 'تیره',
  'settings.language': 'زبان',
  'settings.windowLayout': 'پنجره‌ها',
  'settings.windowLayout.one': '1 پنجره',
  'settings.windowLayout.two': '2 پنجره (بالا و پایین)',

  'slot.top': 'پنجره بالا',
  'slot.bottom': 'پنجره پایین',
  'slot.divider': 'برای تغییر اندازه بکشید',

  'slide.replace': 'جایگزینی این اسلاید',
  'slide.remove': 'حذف این اسلاید',

  'settings.reconnectAll': 'اتصال مجدد به همه فایل‌ها',
  'settings.autoplaySpeed': 'مدت اسلاید',
  'settings.autoplaySpeed.seconds': '{n} ثانیه',
};

export default fa;
