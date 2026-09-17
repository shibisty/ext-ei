import type { TranslationKey } from './en';

const th: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'เพิ่มใหม่',
  'input.placeholder': 'วางลิงก์หรือโค้ด <iframe>',
  'input.placeholderReplace': 'วางลิงก์เพื่อแทนที่สไลด์นี้',
  'emptyState.title': 'ลากรูปภาพ วิดีโอ เสียง หรือไฟล์มาที่นี่',
  'emptyState.subtitle': 'คลิกเพื่อเลือกไฟล์ หรือวางลิงก์ด้านบน — วางหลายไฟล์พร้อมกันเพื่อสร้างสไลด์โชว์',
  'clear.button': 'ล้าง',

  'carousel.prev': 'ก่อนหน้า',
  'carousel.next': 'ถัดไป',
  'carousel.play': 'เล่นสไลด์โชว์',
  'carousel.pause': 'หยุดสไลด์โชว์ชั่วคราว',
  'carousel.goTo': 'ไปที่รายการ {n}',

  'kind.image': 'รูปภาพ',
  'kind.video': 'วิดีโอ',
  'kind.audio': 'เสียง',
  'kind.text': 'ไฟล์ข้อความ',
  'kind.doc': 'เอกสาร',
  'kind.iframe': 'ลิงก์',

  'preview.zoomHint': 'เลื่อนเพื่อซูม • ลากเพื่อเลื่อนมุมมอง',
  'preview.loopToggle': 'เล่นวิดีโอวนซ้ำ',
  'preview.downloadFile': 'ดาวน์โหลดไฟล์',
  'preview.openFile': 'เปิดไฟล์',

  'reconnect.hintHandle': 'ต้องยืนยันสิทธิ์การเข้าถึงอีกครั้งหลังเปิดเบราว์เซอร์ใหม่',
  'reconnect.hintSession':
    'เบราว์เซอร์นี้ไม่สามารถเก็บการอ้างอิงไฟล์ในเครื่องระหว่างเซสชันได้ — เลือกไฟล์อีกครั้งเพื่อดูตัวอย่าง',
  'reconnect.buttonHandle': 'เชื่อมต่อไฟล์อีกครั้ง',
  'reconnect.buttonSession': 'เลือกไฟล์อีกครั้ง',
  'reconnect.defaultLabel': 'ไฟล์ที่แทรกไว้ก่อนหน้านี้',

  'error.unrecognized': 'ไม่รู้จักข้อมูลที่ป้อน ลองใส่ลิงก์โดยตรง โค้ด <iframe> หรือวาง/เลือกไฟล์',
  'error.readFailed': 'ไม่สามารถอ่านไฟล์นั้นได้',
  'error.saveFailed': 'แทรกแล้ว แต่บันทึกไว้ใช้ครั้งต่อไปไม่ได้',

  'settings.title': 'การตั้งค่า',
  'settings.open': 'การตั้งค่า',
  'settings.close': 'ปิดการตั้งค่า',
  'settings.theme': 'ธีม',
  'settings.theme.light': 'สว่าง',
  'settings.theme.dark': 'มืด',
  'settings.language': 'ภาษา',
  'settings.windowLayout': 'หน้าต่าง',
  'settings.windowLayout.one': '1 หน้าต่าง',
  'settings.windowLayout.two': '2 หน้าต่าง (บนและล่าง)',

  'slot.top': 'หน้าต่างด้านบน',
  'slot.bottom': 'หน้าต่างด้านล่าง',
  'slot.divider': 'ลากเพื่อปรับขนาด',

  'slide.replace': 'แทนที่สไลด์นี้',
  'slide.remove': 'ลบสไลด์นี้',

  'settings.reconnectAll': 'เชื่อมต่อไฟล์ทั้งหมดใหม่',
  'settings.autoplaySpeed': 'ระยะเวลาสไลด์',
  'settings.autoplaySpeed.seconds': '{n} วิ',
};

export default th;
