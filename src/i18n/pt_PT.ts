import type { TranslationKey } from './en';

const pt_PT: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Adicionar novo',
  'input.placeholder': 'Cole uma ligação ou código <iframe>',
  'input.placeholderReplace': 'Cole uma ligação para substituir este slide',
  'emptyState.title': 'Arraste uma imagem, vídeo, áudio ou ficheiro para aqui',
  'emptyState.subtitle': 'Clique para escolher um ficheiro, ou cole uma ligação acima — largue vários de uma vez para criar uma apresentação de slides',
  'clear.button': 'Limpar',

  'carousel.prev': 'Anterior',
  'carousel.next': 'Seguinte',
  'carousel.play': 'Reproduzir apresentação',
  'carousel.pause': 'Pausar apresentação',
  'carousel.goTo': 'Ir para o item {n}',

  'kind.image': 'Imagem',
  'kind.video': 'Vídeo',
  'kind.audio': 'Áudio',
  'kind.text': 'Ficheiro de texto',
  'kind.doc': 'Documento',
  'kind.iframe': 'Ligação',

  'preview.zoomHint': 'Deslize para ampliar • arraste para mover',
  'preview.loopToggle': 'Repetir vídeo',
  'preview.downloadFile': 'Transferir ficheiro',
  'preview.openFile': 'Abrir ficheiro',

  'reconnect.hintHandle': 'O acesso tem de ser reconfirmado depois de reabrir o navegador.',
  'reconnect.hintSession':
    'Este navegador não consegue manter uma referência a ficheiros locais entre sessões — selecione-o novamente para pré-visualizar.',
  'reconnect.buttonHandle': 'Reconectar ficheiro',
  'reconnect.buttonSession': 'Escolher ficheiro novamente',
  'reconnect.defaultLabel': 'Ficheiro inserido anteriormente',

  'error.unrecognized': 'Não foi possível reconhecer essa entrada. Experimente uma ligação direta, um excerto de <iframe>, ou largue/escolha um ficheiro.',
  'error.readFailed': 'Não foi possível ler esse ficheiro.',
  'error.saveFailed': 'Inserido, mas não foi possível guardar para a próxima vez.',

  'settings.title': 'Definições',
  'settings.open': 'Definições',
  'settings.close': 'Fechar definições',
  'settings.theme': 'Tema',
  'settings.theme.light': 'Claro',
  'settings.theme.dark': 'Escuro',
  'settings.language': 'Idioma',
  'settings.windowLayout': 'Janelas',
  'settings.windowLayout.one': '1 janela',
  'settings.windowLayout.two': '2 janelas (superior e inferior)',

  'slot.top': 'Janela superior',
  'slot.bottom': 'Janela inferior',
  'slot.divider': 'Arraste para redimensionar',

  'slide.replace': 'Substituir este slide',
  'slide.remove': 'Remover este slide',

  'settings.reconnectAll': 'Religar todos os ficheiros',
  'settings.autoplaySpeed': 'Duração do diapositivo',
  'settings.autoplaySpeed.seconds': '{n} s',
};

export default pt_PT;
