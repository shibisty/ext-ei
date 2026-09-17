import type { TranslationKey } from './en';

const es_419: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Agregar',
  'input.placeholder': 'Pega un enlace o código <iframe>',
  'input.placeholderReplace': 'Pega un enlace para reemplazar esta diapositiva',
  'emptyState.title': 'Arrastra aquí una imagen, video, audio o archivo',
  'emptyState.subtitle': 'Haz clic para elegir un archivo, o pega un enlace arriba — suelta varios a la vez para armar una presentación',
  'clear.button': 'Borrar',

  'carousel.prev': 'Anterior',
  'carousel.next': 'Siguiente',
  'carousel.play': 'Reproducir presentación',
  'carousel.pause': 'Pausar presentación',
  'carousel.goTo': 'Ir al elemento {n}',

  'kind.image': 'Imagen',
  'kind.video': 'Video',
  'kind.audio': 'Audio',
  'kind.text': 'Archivo de texto',
  'kind.doc': 'Documento',
  'kind.iframe': 'Enlace',

  'preview.zoomHint': 'Desplázate para hacer zoom • arrastra para mover',
  'preview.loopToggle': 'Repetir video',
  'preview.downloadFile': 'Descargar archivo',
  'preview.openFile': 'Abrir archivo',

  'reconnect.hintHandle': 'El acceso debe confirmarse de nuevo al volver a abrir el navegador.',
  'reconnect.hintSession':
    'Este navegador no puede conservar la referencia a archivos locales entre sesiones — vuelve a seleccionarlo para previsualizarlo de nuevo.',
  'reconnect.buttonHandle': 'Reconectar archivo',
  'reconnect.buttonSession': 'Elegir archivo de nuevo',
  'reconnect.defaultLabel': 'Archivo insertado anteriormente',

  'error.unrecognized': 'No pudimos reconocer esa entrada. Prueba con un enlace directo, un fragmento <iframe>, o suelta/elige un archivo.',
  'error.readFailed': 'No se pudo leer ese archivo.',
  'error.saveFailed': 'Se insertó, pero no se pudo guardar para la próxima vez.',

  'settings.title': 'Configuración',
  'settings.open': 'Configuración',
  'settings.close': 'Cerrar configuración',
  'settings.theme': 'Tema',
  'settings.theme.light': 'Claro',
  'settings.theme.dark': 'Oscuro',
  'settings.language': 'Idioma',
  'settings.windowLayout': 'Ventanas',
  'settings.windowLayout.one': '1 ventana',
  'settings.windowLayout.two': '2 ventanas (arriba y abajo)',

  'slot.top': 'Ventana superior',
  'slot.bottom': 'Ventana inferior',
  'slot.divider': 'Arrastra para cambiar el tamaño',

  'slide.replace': 'Reemplazar esta diapositiva',
  'slide.remove': 'Quitar esta diapositiva',

  'settings.reconnectAll': 'Reconectar todos los archivos',
  'settings.autoplaySpeed': 'Duración de la diapositiva',
  'settings.autoplaySpeed.seconds': '{n} s',
};

export default es_419;
