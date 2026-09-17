import type { TranslationKey } from './en';

const ms: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Tambah baharu',
  'input.placeholder': 'Tampal pautan atau kod <iframe>',
  'input.placeholderReplace': 'Tampal pautan untuk menggantikan slaid ini',
  'emptyState.title': 'Seret imej, video, audio, atau fail ke sini',
  'emptyState.subtitle':
    'Klik untuk pilih fail, atau tampal pautan di atas — seret beberapa sekali gus untuk membina tayangan slaid',
  'clear.button': 'Kosongkan',

  'carousel.prev': 'Sebelumnya',
  'carousel.next': 'Seterusnya',
  'carousel.play': 'Mainkan tayangan slaid',
  'carousel.pause': 'Jeda tayangan slaid',
  'carousel.goTo': 'Pergi ke item {n}',

  'kind.image': 'Imej',
  'kind.video': 'Video',
  'kind.audio': 'Audio',
  'kind.text': 'Fail teks',
  'kind.doc': 'Dokumen',
  'kind.iframe': 'Pautan',

  'preview.zoomHint': 'Tatal untuk zum • seret untuk gerakkan',
  'preview.loopToggle': 'Ulang video',
  'preview.downloadFile': 'Muat turun fail',
  'preview.openFile': 'Buka fail',

  'reconnect.hintHandle': 'Akses perlu disahkan semula selepas membuka semula pelayar.',
  'reconnect.hintSession':
    'Pelayar ini tidak dapat mengekalkan rujukan kepada fail tempatan antara sesi — pilih semula fail untuk pratonton semula.',
  'reconnect.buttonHandle': 'Sambung semula fail',
  'reconnect.buttonSession': 'Pilih fail semula',
  'reconnect.defaultLabel': 'Fail yang dimasukkan sebelum ini',

  'error.unrecognized': 'Tidak dapat mengecam input tersebut. Cuba pautan terus, kod <iframe>, atau seret/pilih fail.',
  'error.readFailed': 'Tidak dapat membaca fail tersebut.',
  'error.saveFailed': 'Dimasukkan, tetapi tidak dapat disimpan untuk kali seterusnya.',

  'settings.title': 'Tetapan',
  'settings.open': 'Tetapan',
  'settings.close': 'Tutup tetapan',
  'settings.theme': 'Tema',
  'settings.theme.light': 'Cerah',
  'settings.theme.dark': 'Gelap',
  'settings.language': 'Bahasa',
  'settings.windowLayout': 'Tetingkap',
  'settings.windowLayout.one': '1 tetingkap',
  'settings.windowLayout.two': '2 tetingkap (atas & bawah)',

  'slot.top': 'Tetingkap atas',
  'slot.bottom': 'Tetingkap bawah',
  'slot.divider': 'Seret untuk ubah saiz',

  'slide.replace': 'Gantikan slaid ini',
  'slide.remove': 'Buang slaid ini',

  'settings.reconnectAll': 'Sambung semula semua fail',
  'settings.autoplaySpeed': 'Tempoh slaid',
  'settings.autoplaySpeed.seconds': '{n} saat',
};

export default ms;
