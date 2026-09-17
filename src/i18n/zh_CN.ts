import type { TranslationKey } from './en';

const zh_CN: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': '新增',
  'input.placeholder': '粘贴链接或 <iframe> 代码',
  'input.placeholderReplace': '粘贴链接以替换此幻灯片',
  'emptyState.title': '将图片、视频、音频或文件拖到这里',
  'emptyState.subtitle': '点击选择文件，或在上方粘贴链接——一次拖入多个文件即可创建幻灯片放映',
  'clear.button': '清除',

  'carousel.prev': '上一个',
  'carousel.next': '下一个',
  'carousel.play': '播放幻灯片',
  'carousel.pause': '暂停幻灯片',
  'carousel.goTo': '转到第 {n} 项',

  'kind.image': '图片',
  'kind.video': '视频',
  'kind.audio': '音频',
  'kind.text': '文本文件',
  'kind.doc': '文档',
  'kind.iframe': '链接',

  'preview.zoomHint': '滚动缩放 • 拖动平移',
  'preview.loopToggle': '循环播放视频',
  'preview.downloadFile': '下载文件',
  'preview.openFile': '打开文件',

  'reconnect.hintHandle': '重新打开浏览器后需要重新确认访问权限。',
  'reconnect.hintSession':
    '此浏览器无法在会话之间保留本地文件的引用——请重新选择文件以预览。',
  'reconnect.buttonHandle': '重新连接文件',
  'reconnect.buttonSession': '重新选择文件',
  'reconnect.defaultLabel': '先前插入的文件',

  'error.unrecognized': '无法识别该输入内容。请尝试直接链接、<iframe> 代码片段，或拖放/选择文件。',
  'error.readFailed': '无法读取该文件。',
  'error.saveFailed': '已插入，但未能保存以供下次使用。',

  'settings.title': '设置',
  'settings.open': '设置',
  'settings.close': '关闭设置',
  'settings.theme': '主题',
  'settings.theme.light': '浅色',
  'settings.theme.dark': '深色',
  'settings.language': '语言',
  'settings.windowLayout': '窗口',
  'settings.windowLayout.one': '1 个窗口',
  'settings.windowLayout.two': '2 个窗口（上下）',

  'slot.top': '上方窗口',
  'slot.bottom': '下方窗口',
  'slot.divider': '拖动以调整大小',

  'slide.replace': '替换此幻灯片',
  'slide.remove': '删除此幻灯片',

  'settings.reconnectAll': '重新连接所有文件',
  'settings.autoplaySpeed': '幻灯片时长',
  'settings.autoplaySpeed.seconds': '{n}秒',
};

export default zh_CN;
