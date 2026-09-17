import type { TranslationKey } from './en';

const uk: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Додати',
  'input.placeholder': 'Вставте посилання або код <iframe>',
  'input.placeholderReplace': 'Вставте посилання, щоб замінити цей слайд',
  'emptyState.title': 'Перетягніть сюди зображення, відео, аудіо або файл',
  'emptyState.subtitle': 'Натисніть, щоб вибрати файл, або вставте посилання вище — перетягніть кілька одразу, щоб створити слайд-шоу',
  'clear.button': 'Очистити',

  'carousel.prev': 'Назад',
  'carousel.next': 'Далі',
  'carousel.play': 'Запустити слайд-шоу',
  'carousel.pause': 'Призупинити слайд-шоу',
  'carousel.goTo': 'Перейти до елемента {n}',

  'kind.image': 'Зображення',
  'kind.video': 'Відео',
  'kind.audio': 'Аудіо',
  'kind.text': 'Текстовий файл',
  'kind.doc': 'Документ',
  'kind.iframe': 'Посилання',

  'preview.zoomHint': 'Прокрутіть для масштабування • перетягніть для панорамування',
  'preview.loopToggle': 'Зациклити відео',
  'preview.downloadFile': 'Завантажити файл',
  'preview.openFile': 'Відкрити файл',

  'reconnect.hintHandle': 'Після повторного відкриття браузера потрібно підтвердити доступ ще раз.',
  'reconnect.hintSession':
    'Цей браузер не може зберігати посилання на локальні файли між сеансами — виберіть файл повторно для перегляду.',
  'reconnect.buttonHandle': 'Перепідключити файл',
  'reconnect.buttonSession': 'Вибрати файл знову',
  'reconnect.defaultLabel': 'Раніше вставлений файл',

  'error.unrecognized': 'Не вдалося розпізнати введені дані. Спробуйте пряме посилання, фрагмент коду <iframe> або перетягніть/виберіть файл.',
  'error.readFailed': 'Не вдалося прочитати цей файл.',
  'error.saveFailed': 'Вставлено, але не вдалося зберегти для наступного разу.',

  'settings.title': 'Налаштування',
  'settings.open': 'Налаштування',
  'settings.close': 'Закрити налаштування',
  'settings.theme': 'Тема',
  'settings.theme.light': 'Світла',
  'settings.theme.dark': 'Темна',
  'settings.language': 'Мова',
  'settings.windowLayout': 'Вікна',
  'settings.windowLayout.one': '1 вікно',
  'settings.windowLayout.two': '2 вікна (верхнє та нижнє)',

  'slot.top': 'Верхнє вікно',
  'slot.bottom': 'Нижнє вікно',
  'slot.divider': 'Перетягніть, щоб змінити розмір',

  'slide.replace': 'Замінити цей слайд',
  'slide.remove': 'Видалити цей слайд',

  'settings.reconnectAll': 'Перепідключити всі файли',
  'settings.autoplaySpeed': 'Тривалість слайду',
  'settings.autoplaySpeed.seconds': '{n} сек',
};

export default uk;
