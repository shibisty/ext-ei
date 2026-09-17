import type { TranslationKey } from './en';

const id: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Tambah baru',
  'input.placeholder': 'Tempel tautan atau kode <iframe>',
  'input.placeholderReplace': 'Tempel tautan untuk mengganti slide ini',
  'emptyState.title': 'Seret gambar, video, audio, atau file ke sini',
  'emptyState.subtitle': 'Klik untuk memilih file, atau tempel tautan di atas — seret beberapa sekaligus untuk membuat slideshow',
  'clear.button': 'Hapus',

  'carousel.prev': 'Sebelumnya',
  'carousel.next': 'Berikutnya',
  'carousel.play': 'Putar slideshow',
  'carousel.pause': 'Jeda slideshow',
  'carousel.goTo': 'Ke item {n}',

  'kind.image': 'Gambar',
  'kind.video': 'Video',
  'kind.audio': 'Audio',
  'kind.text': 'File teks',
  'kind.doc': 'Dokumen',
  'kind.iframe': 'Tautan',

  'preview.zoomHint': 'Gulir untuk memperbesar • seret untuk menggeser',
  'preview.loopToggle': 'Ulangi video',
  'preview.downloadFile': 'Unduh file',
  'preview.openFile': 'Buka file',

  'reconnect.hintHandle': 'Akses perlu dikonfirmasi ulang setelah membuka kembali browser.',
  'reconnect.hintSession':
    'Browser ini tidak dapat menyimpan referensi ke file lokal antar sesi — pilih ulang file untuk melihat pratinjau lagi.',
  'reconnect.buttonHandle': 'Sambungkan ulang file',
  'reconnect.buttonSession': 'Pilih file lagi',
  'reconnect.defaultLabel': 'File yang sebelumnya disisipkan',

  'error.unrecognized': 'Input tersebut tidak dikenali. Coba tautan langsung, cuplikan <iframe>, atau seret/pilih file.',
  'error.readFailed': 'File tersebut tidak dapat dibaca.',
  'error.saveFailed': 'Berhasil disisipkan, tetapi tidak dapat disimpan untuk lain kali.',

  'settings.title': 'Pengaturan',
  'settings.open': 'Pengaturan',
  'settings.close': 'Tutup pengaturan',
  'settings.theme': 'Tema',
  'settings.theme.light': 'Terang',
  'settings.theme.dark': 'Gelap',
  'settings.language': 'Bahasa',
  'settings.windowLayout': 'Jendela',
  'settings.windowLayout.one': '1 jendela',
  'settings.windowLayout.two': '2 jendela (atas & bawah)',

  'slot.top': 'Jendela atas',
  'slot.bottom': 'Jendela bawah',
  'slot.divider': 'Seret untuk mengubah ukuran',

  'slide.replace': 'Ganti slide ini',
  'slide.remove': 'Hapus slide ini',

  'settings.reconnectAll': 'Sambungkan ulang semua file',
  'settings.autoplaySpeed': 'Durasi slide',
  'settings.autoplaySpeed.seconds': '{n} dtk',
};

export default id;
