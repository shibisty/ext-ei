import type { TranslationKey } from './en';

const tr: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Yeni ekle',
  'input.placeholder': 'Bir bağlantı veya <iframe> kodu yapıştırın',
  'input.placeholderReplace': 'Bu slaydı değiştirmek için bir bağlantı yapıştırın',
  'emptyState.title': 'Buraya bir resim, video, ses veya dosya sürükleyin',
  'emptyState.subtitle': 'Dosya seçmek için tıklayın veya yukarıya bir bağlantı yapıştırın — slayt gösterisi oluşturmak için birden fazlasını aynı anda bırakın',
  'clear.button': 'Temizle',

  'carousel.prev': 'Önceki',
  'carousel.next': 'Sonraki',
  'carousel.play': 'Slayt gösterisini oynat',
  'carousel.pause': 'Slayt gösterisini duraklat',
  'carousel.goTo': '{n}. öğeye git',

  'kind.image': 'Resim',
  'kind.video': 'Video',
  'kind.audio': 'Ses',
  'kind.text': 'Metin dosyası',
  'kind.doc': 'Belge',
  'kind.iframe': 'Bağlantı',

  'preview.zoomHint': 'Yakınlaştırmak için kaydırın • kaydırmak için sürükleyin',
  'preview.loopToggle': 'Videoyu döngüye al',
  'preview.downloadFile': 'Dosyayı indir',
  'preview.openFile': 'Dosyayı aç',

  'reconnect.hintHandle': 'Tarayıcı yeniden açıldığında erişimin yeniden onaylanması gerekir.',
  'reconnect.hintSession':
    "Bu tarayıcı, oturumlar arasında yerel dosyalara referans tutamaz — önizlemek için dosyayı yeniden seçin.",
  'reconnect.buttonHandle': 'Dosyayı yeniden bağla',
  'reconnect.buttonSession': 'Dosyayı yeniden seç',
  'reconnect.defaultLabel': 'Daha önce eklenen dosya',

  'error.unrecognized': 'Bu girdi tanınamadı. Doğrudan bir bağlantı, bir <iframe> kod parçası deneyin veya bir dosya bırakın/seçin.',
  'error.readFailed': 'Bu dosya okunamadı.',
  'error.saveFailed': 'Eklendi ancak bir sonraki kullanım için kaydedilemedi.',

  'settings.title': 'Ayarlar',
  'settings.open': 'Ayarlar',
  'settings.close': 'Ayarları kapat',
  'settings.theme': 'Tema',
  'settings.theme.light': 'Açık',
  'settings.theme.dark': 'Koyu',
  'settings.language': 'Dil',
  'settings.windowLayout': 'Pencereler',
  'settings.windowLayout.one': '1 pencere',
  'settings.windowLayout.two': '2 pencere (üst ve alt)',

  'slot.top': 'Üst pencere',
  'slot.bottom': 'Alt pencere',
  'slot.divider': 'Yeniden boyutlandırmak için sürükleyin',

  'slide.replace': 'Bu slaydı değiştir',
  'slide.remove': 'Bu slaydı kaldır',

  'settings.reconnectAll': 'Tüm dosyaları yeniden bağla',
  'settings.autoplaySpeed': 'Slayt süresi',
  'settings.autoplaySpeed.seconds': '{n} sn',
};

export default tr;
