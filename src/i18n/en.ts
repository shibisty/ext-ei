const en = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Add new',
  'input.placeholder': 'Paste a link or <iframe> code',
  'input.placeholderReplace': 'Paste a link to replace this slide',
  'emptyState.title': 'Drag an image, video, audio, or file here',
  'emptyState.subtitle': 'Click to choose a file, or paste a link above — drop several at once to build a slideshow',
  'clear.button': 'Clear',

  'carousel.prev': 'Previous',
  'carousel.next': 'Next',
  'carousel.play': 'Play slideshow',
  'carousel.pause': 'Pause slideshow',
  'carousel.goTo': 'Go to item {n}',

  'kind.image': 'Image',
  'kind.video': 'Video',
  'kind.audio': 'Audio',
  'kind.text': 'Text file',
  'kind.doc': 'Document',
  'kind.iframe': 'Link',

  'preview.zoomHint': 'Scroll to zoom • drag to pan',
  'preview.loopToggle': 'Loop video',
  'preview.downloadFile': 'Download file',
  'preview.openFile': 'Open file',

  'reconnect.hintHandle': 'Access needs to be re-confirmed after reopening the browser.',
  'reconnect.hintSession':
    "This browser can't keep a reference to local files between sessions — reselect it to preview again.",
  'reconnect.buttonHandle': 'Reconnect file',
  'reconnect.buttonSession': 'Choose file again',
  'reconnect.defaultLabel': 'Previously inserted file',

  'error.unrecognized': "Couldn't recognize that input. Try a direct link, an <iframe> snippet, or drop/choose a file.",
  'error.readFailed': 'Could not read that file.',
  'error.saveFailed': 'Inserted, but could not be saved for next time.',

  'settings.title': 'Settings',
  'settings.open': 'Settings',
  'settings.close': 'Close settings',
  'settings.theme': 'Theme',
  'settings.theme.light': 'Light',
  'settings.theme.dark': 'Dark',
  'settings.language': 'Language',
  'settings.windowLayout': 'Windows',
  'settings.windowLayout.one': '1 window',
  'settings.windowLayout.two': '2 windows (top & bottom)',

  'slot.top': 'Top window',
  'slot.bottom': 'Bottom window',
  'slot.divider': 'Drag to resize',

  'slide.replace': 'Replace this slide',
  'slide.remove': 'Remove this slide',

  'settings.reconnectAll': 'Reconnect all files',
  'settings.autoplaySpeed': 'Slide duration',
  'settings.autoplaySpeed.seconds': '{n} sec',

  'settings.accessibilitySection': 'Accessibility',
  'settings.reduceMotion': 'Reduce motion',
  'settings.highContrast': 'High contrast',
  'settings.textSize': 'Text size',
  'settings.textSize.normal': 'Normal',
  'settings.textSize.large': 'Large',
  'settings.textSize.xlarge': 'Extra large',
  'settings.keepNavVisible': 'Always show slideshow controls',
  'settings.disableAutoplay': 'Stop slides from auto-advancing',
  'settings.restartTour': 'Replay welcome tour',

  'common.on': 'On',
  'common.off': 'Off',

  'onboarding.welcomeTitle': 'Before you start',
  'onboarding.welcomeSubtitle':
    "Set up accessibility options now, or keep the defaults — you can change any of this later in Settings.",
  'onboarding.continue': 'Continue',
  'onboarding.skip': 'Skip tour',
  'onboarding.next': 'Next',
  'onboarding.back': 'Back',
  'onboarding.done': 'Done',
  'onboarding.stepOf': 'Step {current} of {total}',
  'onboarding.tour.input.title': 'Paste or drop here',
  'onboarding.tour.input.body': 'Paste a link or <iframe> code, or click/drop to choose a file — it previews instantly.',
  'onboarding.tour.drop.title': 'Build a slideshow',
  'onboarding.tour.drop.body': 'Drop or paste several files or links at once and they become an auto-advancing slideshow.',
  'onboarding.tour.settings.title': 'Settings',
  'onboarding.tour.settings.body': 'Theme, language, layout, and accessibility options — including replaying this tour — all live here.',

  // --- Presets ---
  'presets.open': 'Presets',
  'presets.title': 'Presets',
  'presets.empty': 'No presets yet — save the current window to create one.',
  'presets.saveNew': 'Save current as preset',
  'presets.chooseWindow': 'Which window?',
  'presets.namePlaceholder': 'Preset name',
  'presets.save': 'Save',
  'presets.cancel': 'Cancel',
  'presets.rename': 'Rename preset',
  'presets.delete': 'Delete preset',
  'presets.openPreset': 'Open preset',
  'presets.createdOn': 'Saved {date}',
};

export default en;
export type TranslationKey = keyof typeof en;
