import type { TranslationKey } from './en';

const sr: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Додај ново',
  'input.placeholder': 'Налепите линк или <iframe> код',
  'input.placeholderReplace': 'Налепите линк да замените овај слајд',
  'emptyState.title': 'Превуците слику, видео, аудио или фајл овде',
  'emptyState.subtitle': 'Кликните да изаберете фајл, или налепите линк изнад — превуците више одједном да направите слајдшоу',
  'clear.button': 'Обриши',

  'carousel.prev': 'Претходно',
  'carousel.next': 'Следеће',
  'carousel.play': 'Покрени слајдшоу',
  'carousel.pause': 'Паузирај слајдшоу',
  'carousel.goTo': 'Иди на ставку {n}',

  'kind.image': 'Слика',
  'kind.video': 'Видео',
  'kind.audio': 'Аудио',
  'kind.text': 'Текстуални фајл',
  'kind.doc': 'Документ',
  'kind.iframe': 'Линк',

  'preview.zoomHint': 'Скролујте за зум • превуците за померање',
  'preview.loopToggle': 'Понављај видео',
  'preview.downloadFile': 'Преузми фајл',
  'preview.openFile': 'Отвори фајл',

  'reconnect.hintHandle': 'Приступ је потребно поново потврдити након поновног отварања прегледача.',
  'reconnect.hintSession':
    'Овај прегледач не може да задржи референцу на локалне фајлове између сесија — изаберите га поново за преглед.',
  'reconnect.buttonHandle': 'Поново повежи фајл',
  'reconnect.buttonSession': 'Изабери фајл поново',
  'reconnect.defaultLabel': 'Претходно уметнут фајл',

  'error.unrecognized': 'Није могуће препознати овај унос. Пробајте директан линк, <iframe> код, или превуците/изаберите фајл.',
  'error.readFailed': 'Није могуће прочитати тај фајл.',
  'error.saveFailed': 'Уметнуто, али није могло бити сачувано за следећи пут.',

  'settings.title': 'Подешавања',
  'settings.open': 'Подешавања',
  'settings.close': 'Затвори подешавања',
  'settings.theme': 'Тема',
  'settings.theme.light': 'Светла',
  'settings.theme.dark': 'Тамна',
  'settings.language': 'Језик',
  'settings.windowLayout': 'Прозори',
  'settings.windowLayout.one': '1 прозор',
  'settings.windowLayout.two': '2 прозора (горњи и доњи)',

  'slot.top': 'Горњи прозор',
  'slot.bottom': 'Доњи прозор',
  'slot.divider': 'Превуците за промену величине',

  'slide.replace': 'Замени овај слајд',
  'slide.remove': 'Уклони овај слајд',

  'settings.reconnectAll': 'Поново повежи све датотеке',
  'settings.autoplaySpeed': 'Трајање слајда',
  'settings.autoplaySpeed.seconds': '{n} с',
};

export default sr;
