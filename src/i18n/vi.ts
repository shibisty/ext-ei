import type { TranslationKey } from './en';

const vi: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Thêm mới',
  'input.placeholder': 'Dán liên kết hoặc mã <iframe>',
  'input.placeholderReplace': 'Dán liên kết để thay thế slide này',
  'emptyState.title': 'Kéo hình ảnh, video, âm thanh hoặc tệp vào đây',
  'emptyState.subtitle': 'Nhấp để chọn tệp, hoặc dán liên kết ở trên — thả nhiều tệp cùng lúc để tạo trình chiếu',
  'clear.button': 'Xóa',

  'carousel.prev': 'Trước',
  'carousel.next': 'Tiếp theo',
  'carousel.play': 'Phát trình chiếu',
  'carousel.pause': 'Tạm dừng trình chiếu',
  'carousel.goTo': 'Đi tới mục {n}',

  'kind.image': 'Hình ảnh',
  'kind.video': 'Video',
  'kind.audio': 'Âm thanh',
  'kind.text': 'Tệp văn bản',
  'kind.doc': 'Tài liệu',
  'kind.iframe': 'Liên kết',

  'preview.zoomHint': 'Cuộn để phóng to • kéo để di chuyển',
  'preview.loopToggle': 'Lặp video',
  'preview.downloadFile': 'Tải tệp xuống',
  'preview.openFile': 'Mở tệp',

  'reconnect.hintHandle': 'Cần xác nhận lại quyền truy cập sau khi mở lại trình duyệt.',
  'reconnect.hintSession':
    'Trình duyệt này không thể giữ tham chiếu đến tệp cục bộ giữa các phiên — hãy chọn lại tệp để xem trước.',
  'reconnect.buttonHandle': 'Kết nối lại tệp',
  'reconnect.buttonSession': 'Chọn lại tệp',
  'reconnect.defaultLabel': 'Tệp đã chèn trước đó',

  'error.unrecognized': 'Không nhận dạng được dữ liệu đầu vào đó. Hãy thử liên kết trực tiếp, đoạn mã <iframe>, hoặc thả/chọn tệp.',
  'error.readFailed': 'Không thể đọc tệp đó.',
  'error.saveFailed': 'Đã chèn, nhưng không thể lưu cho lần sau.',

  'settings.title': 'Cài đặt',
  'settings.open': 'Cài đặt',
  'settings.close': 'Đóng cài đặt',
  'settings.theme': 'Giao diện',
  'settings.theme.light': 'Sáng',
  'settings.theme.dark': 'Tối',
  'settings.language': 'Ngôn ngữ',
  'settings.windowLayout': 'Cửa sổ',
  'settings.windowLayout.one': '1 cửa sổ',
  'settings.windowLayout.two': '2 cửa sổ (trên & dưới)',

  'slot.top': 'Cửa sổ trên',
  'slot.bottom': 'Cửa sổ dưới',
  'slot.divider': 'Kéo để thay đổi kích thước',

  'slide.replace': 'Thay thế slide này',
  'slide.remove': 'Xóa slide này',

  'settings.reconnectAll': 'Kết nối lại tất cả tệp',
  'settings.autoplaySpeed': 'Thời lượng slide',
  'settings.autoplaySpeed.seconds': '{n} giây',
};

export default vi;
