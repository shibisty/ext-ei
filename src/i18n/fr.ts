import type { TranslationKey } from './en';

const fr: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Ajouter',
  'input.placeholder': 'Collez un lien ou du code <iframe>',
  'input.placeholderReplace': 'Collez un lien pour remplacer cette diapositive',
  'emptyState.title': 'Glissez une image, une vidéo, un audio ou un fichier ici',
  'emptyState.subtitle': 'Cliquez pour choisir un fichier, ou collez un lien ci-dessus — déposez-en plusieurs à la fois pour créer un diaporama',
  'clear.button': 'Effacer',

  'carousel.prev': 'Précédent',
  'carousel.next': 'Suivant',
  'carousel.play': 'Lancer le diaporama',
  'carousel.pause': 'Mettre le diaporama en pause',
  'carousel.goTo': "Aller à l'élément {n}",

  'kind.image': 'Image',
  'kind.video': 'Vidéo',
  'kind.audio': 'Audio',
  'kind.text': 'Fichier texte',
  'kind.doc': 'Document',
  'kind.iframe': 'Lien',

  'preview.zoomHint': 'Faites défiler pour zoomer • glissez pour déplacer',
  'preview.loopToggle': 'Lire la vidéo en boucle',
  'preview.downloadFile': 'Télécharger le fichier',
  'preview.openFile': 'Ouvrir le fichier',

  'reconnect.hintHandle': "L'accès doit être reconfirmé après avoir rouvert le navigateur.",
  'reconnect.hintSession':
    "Ce navigateur ne peut pas conserver de référence aux fichiers locaux d'une session à l'autre — resélectionnez-le pour prévisualiser à nouveau.",
  'reconnect.buttonHandle': 'Reconnecter le fichier',
  'reconnect.buttonSession': 'Choisir le fichier à nouveau',
  'reconnect.defaultLabel': 'Fichier précédemment inséré',

  'error.unrecognized': 'Impossible de reconnaître cette saisie. Essayez un lien direct, un extrait <iframe>, ou déposez/choisissez un fichier.',
  'error.readFailed': 'Impossible de lire ce fichier.',
  'error.saveFailed': 'Inséré, mais impossible à enregistrer pour la prochaine fois.',

  'settings.title': 'Paramètres',
  'settings.open': 'Paramètres',
  'settings.close': 'Fermer les paramètres',
  'settings.theme': 'Thème',
  'settings.theme.light': 'Clair',
  'settings.theme.dark': 'Sombre',
  'settings.language': 'Langue',
  'settings.windowLayout': 'Fenêtres',
  'settings.windowLayout.one': '1 fenêtre',
  'settings.windowLayout.two': '2 fenêtres (haut et bas)',

  'slot.top': 'Fenêtre du haut',
  'slot.bottom': 'Fenêtre du bas',
  'slot.divider': 'Glisser pour redimensionner',

  'slide.replace': 'Remplacer cette diapositive',
  'slide.remove': 'Supprimer cette diapositive',

  'settings.reconnectAll': 'Reconnecter tous les fichiers',
  'settings.autoplaySpeed': 'Durée de la diapositive',
  'settings.autoplaySpeed.seconds': '{n} s',
};

export default fr;
