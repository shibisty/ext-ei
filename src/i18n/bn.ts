import type { TranslationKey } from './en';

const bn: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'নতুন যোগ করুন',
  'input.placeholder': 'একটি লিঙ্ক বা <iframe> কোড পেস্ট করুন',
  'input.placeholderReplace': 'এই স্লাইড প্রতিস্থাপন করতে একটি লিঙ্ক পেস্ট করুন',
  'emptyState.title': 'এখানে একটি ছবি, ভিডিও, অডিও বা ফাইল টেনে আনুন',
  'emptyState.subtitle': 'ফাইল বেছে নিতে ক্লিক করুন, অথবা উপরে লিঙ্ক পেস্ট করুন — স্লাইডশো তৈরি করতে একসাথে একাধিক ফাইল ছাড়ুন',
  'clear.button': 'মুছুন',

  'carousel.prev': 'পূর্ববর্তী',
  'carousel.next': 'পরবর্তী',
  'carousel.play': 'স্লাইডশো চালান',
  'carousel.pause': 'স্লাইডশো থামান',
  'carousel.goTo': 'আইটেম {n}-এ যান',

  'kind.image': 'ছবি',
  'kind.video': 'ভিডিও',
  'kind.audio': 'অডিও',
  'kind.text': 'টেক্সট ফাইল',
  'kind.doc': 'ডকুমেন্ট',
  'kind.iframe': 'লিঙ্ক',

  'preview.zoomHint': 'জুম করতে স্ক্রল করুন • প্যান করতে টেনে আনুন',
  'preview.loopToggle': 'ভিডিও লুপ করুন',
  'preview.downloadFile': 'ফাইল ডাউনলোড করুন',
  'preview.openFile': 'ফাইল খুলুন',

  'reconnect.hintHandle': 'ব্রাউজার আবার খোলার পর অ্যাক্সেস পুনরায় নিশ্চিত করতে হবে।',
  'reconnect.hintSession':
    'এই ব্রাউজার সেশনের মধ্যে স্থানীয় ফাইলের রেফারেন্স রাখতে পারে না — প্রিভিউ করতে আবার নির্বাচন করুন।',
  'reconnect.buttonHandle': 'ফাইল পুনরায় সংযুক্ত করুন',
  'reconnect.buttonSession': 'ফাইল আবার বেছে নিন',
  'reconnect.defaultLabel': 'পূর্বে সন্নিবেশিত ফাইল',

  'error.unrecognized': 'ইনপুটটি চেনা যায়নি। একটি সরাসরি লিঙ্ক, <iframe> কোড চেষ্টা করুন, অথবা ফাইল ছাড়ুন/বেছে নিন।',
  'error.readFailed': 'এই ফাইলটি পড়া যায়নি।',
  'error.saveFailed': 'সন্নিবেশিত হয়েছে, তবে পরবর্তী বারের জন্য সংরক্ষণ করা যায়নি।',

  'settings.title': 'সেটিংস',
  'settings.open': 'সেটিংস',
  'settings.close': 'সেটিংস বন্ধ করুন',
  'settings.theme': 'থিম',
  'settings.theme.light': 'হালকা',
  'settings.theme.dark': 'গাঢ়',
  'settings.language': 'ভাষা',
  'settings.windowLayout': 'উইন্ডো',
  'settings.windowLayout.one': '১টি উইন্ডো',
  'settings.windowLayout.two': '২টি উইন্ডো (উপরে ও নিচে)',

  'slot.top': 'উপরের উইন্ডো',
  'slot.bottom': 'নিচের উইন্ডো',
  'slot.divider': 'আকার পরিবর্তন করতে টেনে আনুন',

  'slide.replace': 'এই স্লাইড প্রতিস্থাপন করুন',
  'slide.remove': 'এই স্লাইড সরান',

  'settings.reconnectAll': 'সব ফাইল পুনরায় সংযুক্ত করুন',
  'settings.autoplaySpeed': 'স্লাইডের সময়কাল',
  'settings.autoplaySpeed.seconds': '{n} সেকেন্ড',
};

export default bn;
