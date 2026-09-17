import type { TranslationKey } from './en';

const ru: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Добавить',
  'input.placeholder': 'Вставьте ссылку или код <iframe>',
  'input.placeholderReplace': 'Вставьте ссылку, чтобы заменить этот слайд',
  'emptyState.title': 'Перетащите сюда изображение, видео, аудио или файл',
  'emptyState.subtitle': 'Нажмите, чтобы выбрать файл, или вставьте ссылку выше — перетащите сразу несколько, чтобы собрать слайд-шоу',
  'clear.button': 'Очистить',

  'carousel.prev': 'Назад',
  'carousel.next': 'Далее',
  'carousel.play': 'Запустить слайд-шоу',
  'carousel.pause': 'Приостановить слайд-шоу',
  'carousel.goTo': 'Перейти к элементу {n}',

  'kind.image': 'Изображение',
  'kind.video': 'Видео',
  'kind.audio': 'Аудио',
  'kind.text': 'Текстовый файл',
  'kind.doc': 'Документ',
  'kind.iframe': 'Ссылка',

  'preview.zoomHint': 'Прокрутите для зума • перетащите для панорамирования',
  'preview.loopToggle': 'Зациклить видео',
  'preview.downloadFile': 'Скачать файл',
  'preview.openFile': 'Открыть файл',

  'reconnect.hintHandle': 'После перезапуска браузера нужно заново подтвердить доступ.',
  'reconnect.hintSession':
    'Этот браузер не может сохранять ссылку на локальные файлы между сессиями — выберите файл заново для предпросмотра.',
  'reconnect.buttonHandle': 'Переподключить файл',
  'reconnect.buttonSession': 'Выбрать файл снова',
  'reconnect.defaultLabel': 'Ранее вставленный файл',

  'error.unrecognized': 'Не удалось распознать введённые данные. Попробуйте прямую ссылку, код <iframe> или перетащите/выберите файл.',
  'error.readFailed': 'Не удалось прочитать этот файл.',
  'error.saveFailed': 'Вставлено, но не удалось сохранить для следующего раза.',

  'settings.title': 'Настройки',
  'settings.open': 'Настройки',
  'settings.close': 'Закрыть настройки',
  'settings.theme': 'Тема',
  'settings.theme.light': 'Светлая',
  'settings.theme.dark': 'Тёмная',
  'settings.language': 'Язык',
  'settings.windowLayout': 'Окна',
  'settings.windowLayout.one': '1 окно',
  'settings.windowLayout.two': '2 окна (верхнее и нижнее)',

  'slot.top': 'Верхнее окно',
  'slot.bottom': 'Нижнее окно',
  'slot.divider': 'Перетащите для изменения размера',

  'slide.replace': 'Заменить этот слайд',
  'slide.remove': 'Удалить этот слайд',

  'settings.reconnectAll': 'Переподключить все файлы',
  'settings.autoplaySpeed': 'Длительность слайда',
  'settings.autoplaySpeed.seconds': '{n} сек',
};

export default ru;
