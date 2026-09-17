import type { TranslationKey } from './en';

const ja: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': '新規追加',
  'input.placeholder': 'リンクまたは<iframe>コードを貼り付け',
  'input.placeholderReplace': 'このスライドを置き換えるリンクを貼り付け',
  'emptyState.title': '画像、動画、音声、ファイルをここにドラッグ',
  'emptyState.subtitle': 'クリックしてファイルを選択、または上にリンクを貼り付け — 複数まとめてドロップするとスライドショーになります',
  'clear.button': 'クリア',

  'carousel.prev': '前へ',
  'carousel.next': '次へ',
  'carousel.play': 'スライドショーを再生',
  'carousel.pause': 'スライドショーを一時停止',
  'carousel.goTo': '項目{n}へ移動',

  'kind.image': '画像',
  'kind.video': '動画',
  'kind.audio': '音声',
  'kind.text': 'テキストファイル',
  'kind.doc': 'ドキュメント',
  'kind.iframe': 'リンク',

  'preview.zoomHint': 'スクロールでズーム • ドラッグで移動',
  'preview.loopToggle': '動画をループ再生',
  'preview.downloadFile': 'ファイルをダウンロード',
  'preview.openFile': 'ファイルを開く',

  'reconnect.hintHandle': 'ブラウザを再度開いた後は、アクセスの再確認が必要です。',
  'reconnect.hintSession':
    'このブラウザはセッション間でローカルファイルの参照を保持できません — プレビューするにはファイルを選び直してください。',
  'reconnect.buttonHandle': 'ファイルを再接続',
  'reconnect.buttonSession': 'ファイルを選び直す',
  'reconnect.defaultLabel': '以前挿入したファイル',

  'error.unrecognized': '入力内容を認識できませんでした。直接リンク、<iframe>スニペット、またはファイルのドロップ/選択をお試しください。',
  'error.readFailed': 'そのファイルを読み込めませんでした。',
  'error.saveFailed': '挿入されましたが、次回のために保存できませんでした。',

  'settings.title': '設定',
  'settings.open': '設定',
  'settings.close': '設定を閉じる',
  'settings.theme': 'テーマ',
  'settings.theme.light': 'ライト',
  'settings.theme.dark': 'ダーク',
  'settings.language': '言語',
  'settings.windowLayout': 'ウィンドウ',
  'settings.windowLayout.one': '1つのウィンドウ',
  'settings.windowLayout.two': '2つのウィンドウ（上下）',

  'slot.top': '上のウィンドウ',
  'slot.bottom': '下のウィンドウ',
  'slot.divider': 'ドラッグしてサイズ変更',

  'slide.replace': 'このスライドを置き換え',
  'slide.remove': 'このスライドを削除',

  'settings.reconnectAll': 'すべてのファイルを再接続',
  'settings.autoplaySpeed': 'スライドの表示時間',
  'settings.autoplaySpeed.seconds': '{n}秒',
};

export default ja;
