import type { TranslationKey } from './en';

const bg: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Добави ново',
  'input.placeholder': 'Поставете връзка или код на <iframe>',
  'input.placeholderReplace': 'Поставете връзка, за да замените този слайд',
  'emptyState.title': 'Плъзнете изображение, видео, аудио или файл тук',
  'emptyState.subtitle': 'Кликнете, за да изберете файл, или поставете връзка по-горе — пуснете няколко наведнъж, за да създадете слайдшоу',
  'clear.button': 'Изчисти',

  'carousel.prev': 'Назад',
  'carousel.next': 'Напред',
  'carousel.play': 'Пусни слайдшоуто',
  'carousel.pause': 'Пауза на слайдшоуто',
  'carousel.goTo': 'Отиди на елемент {n}',

  'kind.image': 'Изображение',
  'kind.video': 'Видео',
  'kind.audio': 'Аудио',
  'kind.text': 'Текстов файл',
  'kind.doc': 'Документ',
  'kind.iframe': 'Връзка',

  'preview.zoomHint': 'Превъртете за мащабиране • плъзнете за преместване',
  'preview.loopToggle': 'Повтаряй видеото',
  'preview.downloadFile': 'Изтегли файла',
  'preview.openFile': 'Отвори файла',

  'reconnect.hintHandle': 'Достъпът трябва да бъде потвърден отново след отваряне на браузъра.',
  'reconnect.hintSession':
    'Този браузър не може да пази връзка към локални файлове между сесиите — изберете го отново, за да прегледате.',
  'reconnect.buttonHandle': 'Свържи отново файла',
  'reconnect.buttonSession': 'Изберете файла отново',
  'reconnect.defaultLabel': 'Преди това вмъкнат файл',

  'error.unrecognized': 'Въведеното не бе разпознато. Опитайте с директна връзка, код на <iframe> или пуснете/изберете файл.',
  'error.readFailed': 'Файлът не можа да бъде прочетен.',
  'error.saveFailed': 'Вмъкнато е, но не можа да бъде запазено за следващия път.',

  'settings.title': 'Настройки',
  'settings.open': 'Настройки',
  'settings.close': 'Затвори настройките',
  'settings.theme': 'Тема',
  'settings.theme.light': 'Светла',
  'settings.theme.dark': 'Тъмна',
  'settings.language': 'Език',
  'settings.windowLayout': 'Прозорци',
  'settings.windowLayout.one': '1 прозорец',
  'settings.windowLayout.two': '2 прозореца (горен и долен)',

  'slot.top': 'Горен прозорец',
  'slot.bottom': 'Долен прозорец',
  'slot.divider': 'Плъзнете за преоразмеряване',

  'slide.replace': 'Замени този слайд',
  'slide.remove': 'Премахни този слайд',

  'settings.reconnectAll': 'Повторно свързване на всички файлове',
  'settings.autoplaySpeed': 'Продължителност на слайда',
  'settings.autoplaySpeed.seconds': '{n} сек',
};

export default bg;
