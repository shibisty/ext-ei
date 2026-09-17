import type { TranslationKey } from './en';

const el: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Προσθήκη νέου',
  'input.placeholder': 'Επικολλήστε έναν σύνδεσμο ή κώδικα <iframe>',
  'input.placeholderReplace': 'Επικολλήστε έναν σύνδεσμο για να αντικαταστήσετε αυτήν τη διαφάνεια',
  'emptyState.title': 'Σύρετε εδώ μια εικόνα, βίντεο, ήχο ή αρχείο',
  'emptyState.subtitle': 'Κάντε κλικ για να επιλέξετε αρχείο, ή επικολλήστε έναν σύνδεσμο παραπάνω — αφήστε πολλά ταυτόχρονα για να δημιουργήσετε παρουσίαση',
  'clear.button': 'Εκκαθάριση',

  'carousel.prev': 'Προηγούμενο',
  'carousel.next': 'Επόμενο',
  'carousel.play': 'Αναπαραγωγή παρουσίασης',
  'carousel.pause': 'Παύση παρουσίασης',
  'carousel.goTo': 'Μετάβαση στο στοιχείο {n}',

  'kind.image': 'Εικόνα',
  'kind.video': 'Βίντεο',
  'kind.audio': 'Ήχος',
  'kind.text': 'Αρχείο κειμένου',
  'kind.doc': 'Έγγραφο',
  'kind.iframe': 'Σύνδεσμος',

  'preview.zoomHint': 'Κύλιση για ζουμ • σύρσιμο για μετακίνηση',
  'preview.loopToggle': 'Επανάληψη βίντεο',
  'preview.downloadFile': 'Λήψη αρχείου',
  'preview.openFile': 'Άνοιγμα αρχείου',

  'reconnect.hintHandle': 'Η πρόσβαση πρέπει να επιβεβαιωθεί ξανά μετά το άνοιγμα του προγράμματος περιήγησης.',
  'reconnect.hintSession':
    'Αυτό το πρόγραμμα περιήγησης δεν μπορεί να διατηρήσει αναφορά σε τοπικά αρχεία μεταξύ συνεδριών — επιλέξτε το ξανά για προεπισκόπηση.',
  'reconnect.buttonHandle': 'Επανασύνδεση αρχείου',
  'reconnect.buttonSession': 'Επιλέξτε ξανά το αρχείο',
  'reconnect.defaultLabel': 'Προηγουμένως εισαγμένο αρχείο',

  'error.unrecognized': 'Δεν ήταν δυνατή η αναγνώριση της εισόδου. Δοκιμάστε έναν άμεσο σύνδεσμο, κώδικα <iframe>, ή αφήστε/επιλέξτε ένα αρχείο.',
  'error.readFailed': 'Δεν ήταν δυνατή η ανάγνωση αυτού του αρχείου.',
  'error.saveFailed': 'Εισήχθη, αλλά δεν ήταν δυνατή η αποθήκευση για την επόμενη φορά.',

  'settings.title': 'Ρυθμίσεις',
  'settings.open': 'Ρυθμίσεις',
  'settings.close': 'Κλείσιμο ρυθμίσεων',
  'settings.theme': 'Θέμα',
  'settings.theme.light': 'Ανοιχτόχρωμο',
  'settings.theme.dark': 'Σκούρο',
  'settings.language': 'Γλώσσα',
  'settings.windowLayout': 'Παράθυρα',
  'settings.windowLayout.one': '1 παράθυρο',
  'settings.windowLayout.two': '2 παράθυρα (πάνω & κάτω)',

  'slot.top': 'Πάνω παράθυρο',
  'slot.bottom': 'Κάτω παράθυρο',
  'slot.divider': 'Σύρετε για αλλαγή μεγέθους',

  'slide.replace': 'Αντικατάσταση αυτής της διαφάνειας',
  'slide.remove': 'Αφαίρεση αυτής της διαφάνειας',

  'settings.reconnectAll': 'Επανασύνδεση όλων των αρχείων',
  'settings.autoplaySpeed': 'Διάρκεια διαφάνειας',
  'settings.autoplaySpeed.seconds': '{n} δευτ',
};

export default el;
