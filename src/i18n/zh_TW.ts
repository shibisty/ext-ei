import type { TranslationKey } from './en';

const zh_TW: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': '新增',
  'input.placeholder': '貼上連結或 <iframe> 程式碼',
  'input.placeholderReplace': '貼上連結以取代此投影片',
  'emptyState.title': '將圖片、影片、音訊或檔案拖曳到這裡',
  'emptyState.subtitle': '點擊以選擇檔案，或在上方貼上連結——一次拖放多個檔案即可建立投影播放',
  'clear.button': '清除',

  'carousel.prev': '上一個',
  'carousel.next': '下一個',
  'carousel.play': '播放投影播放',
  'carousel.pause': '暫停投影播放',
  'carousel.goTo': '前往第 {n} 項',

  'kind.image': '圖片',
  'kind.video': '影片',
  'kind.audio': '音訊',
  'kind.text': '文字檔案',
  'kind.doc': '文件',
  'kind.iframe': '連結',

  'preview.zoomHint': '捲動以縮放 • 拖曳以平移',
  'preview.loopToggle': '循環播放影片',
  'preview.downloadFile': '下載檔案',
  'preview.openFile': '開啟檔案',

  'reconnect.hintHandle': '重新開啟瀏覽器後，需要重新確認存取權限。',
  'reconnect.hintSession':
    '此瀏覽器無法在不同工作階段之間保留本機檔案的參照——請重新選擇檔案以預覽。',
  'reconnect.buttonHandle': '重新連接檔案',
  'reconnect.buttonSession': '重新選擇檔案',
  'reconnect.defaultLabel': '先前插入的檔案',

  'error.unrecognized': '無法辨識該輸入內容。請嘗試直接連結、<iframe> 程式碼片段，或拖放/選擇檔案。',
  'error.readFailed': '無法讀取該檔案。',
  'error.saveFailed': '已插入，但無法儲存以供下次使用。',

  'settings.title': '設定',
  'settings.open': '設定',
  'settings.close': '關閉設定',
  'settings.theme': '主題',
  'settings.theme.light': '淺色',
  'settings.theme.dark': '深色',
  'settings.language': '語言',
  'settings.windowLayout': '視窗',
  'settings.windowLayout.one': '1 個視窗',
  'settings.windowLayout.two': '2 個視窗（上、下）',

  'slot.top': '上方視窗',
  'slot.bottom': '下方視窗',
  'slot.divider': '拖曳以調整大小',

  'slide.replace': '取代此投影片',
  'slide.remove': '移除此投影片',

  'settings.reconnectAll': '重新連接所有檔案',
  'settings.autoplaySpeed': '投影片時長',
  'settings.autoplaySpeed.seconds': '{n}秒',
};

export default zh_TW;
