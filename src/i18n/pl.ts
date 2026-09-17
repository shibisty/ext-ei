import type { TranslationKey } from './en';

const pl: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Dodaj nowy',
  'input.placeholder': 'Wklej link lub kod <iframe>',
  'input.placeholderReplace': 'Wklej link, aby zastąpić ten slajd',
  'emptyState.title': 'Przeciągnij tutaj obraz, wideo, dźwięk lub plik',
  'emptyState.subtitle':
    'Kliknij, aby wybrać plik, lub wklej link powyżej — upuść kilka naraz, aby utworzyć pokaz slajdów',
  'clear.button': 'Wyczyść',

  'carousel.prev': 'Wstecz',
  'carousel.next': 'Dalej',
  'carousel.play': 'Odtwórz pokaz slajdów',
  'carousel.pause': 'Wstrzymaj pokaz slajdów',
  'carousel.goTo': 'Przejdź do elementu {n}',

  'kind.image': 'Obraz',
  'kind.video': 'Wideo',
  'kind.audio': 'Dźwięk',
  'kind.text': 'Plik tekstowy',
  'kind.doc': 'Dokument',
  'kind.iframe': 'Link',

  'preview.zoomHint': 'Przewiń, aby powiększyć • przeciągnij, aby przesunąć',
  'preview.loopToggle': 'Zapętl wideo',
  'preview.downloadFile': 'Pobierz plik',
  'preview.openFile': 'Otwórz plik',

  'reconnect.hintHandle': 'Dostęp trzeba potwierdzić ponownie po ponownym otwarciu przeglądarki.',
  'reconnect.hintSession':
    'Ta przeglądarka nie może zachować odwołania do plików lokalnych między sesjami — wybierz plik ponownie, aby zobaczyć podgląd.',
  'reconnect.buttonHandle': 'Połącz plik ponownie',
  'reconnect.buttonSession': 'Wybierz plik ponownie',
  'reconnect.defaultLabel': 'Wcześniej wstawiony plik',

  'error.unrecognized': 'Nie udało się rozpoznać tych danych. Spróbuj bezpośredniego linku, fragmentu <iframe> albo przeciągnij/wybierz plik.',
  'error.readFailed': 'Nie udało się odczytać tego pliku.',
  'error.saveFailed': 'Wstawiono, ale nie udało się zapisać na następny raz.',

  'settings.title': 'Ustawienia',
  'settings.open': 'Ustawienia',
  'settings.close': 'Zamknij ustawienia',
  'settings.theme': 'Motyw',
  'settings.theme.light': 'Jasny',
  'settings.theme.dark': 'Ciemny',
  'settings.language': 'Język',
  'settings.windowLayout': 'Okna',
  'settings.windowLayout.one': '1 okno',
  'settings.windowLayout.two': '2 okna (góra i dół)',

  'slot.top': 'Górne okno',
  'slot.bottom': 'Dolne okno',
  'slot.divider': 'Przeciągnij, aby zmienić rozmiar',

  'slide.replace': 'Zastąp ten slajd',
  'slide.remove': 'Usuń ten slajd',

  'settings.reconnectAll': 'Połącz ponownie wszystkie pliki',
  'settings.autoplaySpeed': 'Czas trwania slajdu',
  'settings.autoplaySpeed.seconds': '{n} s',
};

export default pl;
