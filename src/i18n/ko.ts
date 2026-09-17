import type { TranslationKey } from './en';

const ko: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': '새로 추가',
  'input.placeholder': '링크 또는 <iframe> 코드를 붙여넣으세요',
  'input.placeholderReplace': '이 슬라이드를 교체할 링크를 붙여넣으세요',
  'emptyState.title': '이미지, 동영상, 오디오 또는 파일을 여기에 끌어다 놓으세요',
  'emptyState.subtitle': '클릭하여 파일을 선택하거나 위에 링크를 붙여넣으세요 — 여러 개를 한 번에 놓으면 슬라이드쇼가 만들어집니다',
  'clear.button': '지우기',

  'carousel.prev': '이전',
  'carousel.next': '다음',
  'carousel.play': '슬라이드쇼 재생',
  'carousel.pause': '슬라이드쇼 일시정지',
  'carousel.goTo': '{n}번 항목으로 이동',

  'kind.image': '이미지',
  'kind.video': '동영상',
  'kind.audio': '오디오',
  'kind.text': '텍스트 파일',
  'kind.doc': '문서',
  'kind.iframe': '링크',

  'preview.zoomHint': '스크롤로 확대/축소 • 드래그로 이동',
  'preview.loopToggle': '동영상 반복 재생',
  'preview.downloadFile': '파일 다운로드',
  'preview.openFile': '파일 열기',

  'reconnect.hintHandle': '브라우저를 다시 연 후에는 접근 권한을 다시 확인해야 합니다.',
  'reconnect.hintSession':
    '이 브라우저는 세션 간에 로컬 파일에 대한 참조를 유지할 수 없습니다 — 미리보기를 다시 보려면 파일을 다시 선택하세요.',
  'reconnect.buttonHandle': '파일 다시 연결',
  'reconnect.buttonSession': '파일 다시 선택',
  'reconnect.defaultLabel': '이전에 삽입한 파일',

  'error.unrecognized': '입력한 내용을 인식할 수 없습니다. 직접 링크, <iframe> 코드를 입력하거나 파일을 끌어다 놓거나 선택해 보세요.',
  'error.readFailed': '이 파일을 읽을 수 없습니다.',
  'error.saveFailed': '삽입되었지만 다음을 위해 저장하지 못했습니다.',

  'settings.title': '설정',
  'settings.open': '설정',
  'settings.close': '설정 닫기',
  'settings.theme': '테마',
  'settings.theme.light': '라이트',
  'settings.theme.dark': '다크',
  'settings.language': '언어',
  'settings.windowLayout': '창',
  'settings.windowLayout.one': '창 1개',
  'settings.windowLayout.two': '창 2개 (위/아래)',

  'slot.top': '위쪽 창',
  'slot.bottom': '아래쪽 창',
  'slot.divider': '드래그하여 크기 조절',

  'slide.replace': '이 슬라이드 교체',
  'slide.remove': '이 슬라이드 삭제',

  'settings.reconnectAll': '모든 파일 다시 연결',
  'settings.autoplaySpeed': '슬라이드 지속 시간',
  'settings.autoplaySpeed.seconds': '{n}초',
};

export default ko;
