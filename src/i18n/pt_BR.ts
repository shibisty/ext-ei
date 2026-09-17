import type { TranslationKey } from './en';

const pt_BR: Record<TranslationKey, string> = {
  'app.title': 'Embed Inserter',
  'app.addNew': 'Adicionar novo',
  'input.placeholder': 'Cole um link ou código <iframe>',
  'input.placeholderReplace': 'Cole um link para substituir este slide',
  'emptyState.title': 'Arraste uma imagem, vídeo, áudio ou arquivo aqui',
  'emptyState.subtitle': 'Clique para escolher um arquivo, ou cole um link acima — solte vários de uma vez para criar uma apresentação de slides',
  'clear.button': 'Limpar',

  'carousel.prev': 'Anterior',
  'carousel.next': 'Próximo',
  'carousel.play': 'Reproduzir apresentação',
  'carousel.pause': 'Pausar apresentação',
  'carousel.goTo': 'Ir para o item {n}',

  'kind.image': 'Imagem',
  'kind.video': 'Vídeo',
  'kind.audio': 'Áudio',
  'kind.text': 'Arquivo de texto',
  'kind.doc': 'Documento',
  'kind.iframe': 'Link',

  'preview.zoomHint': 'Role para dar zoom • arraste para mover',
  'preview.loopToggle': 'Repetir vídeo',
  'preview.downloadFile': 'Baixar arquivo',
  'preview.openFile': 'Abrir arquivo',

  'reconnect.hintHandle': 'O acesso precisa ser confirmado novamente após reabrir o navegador.',
  'reconnect.hintSession':
    'Este navegador não consegue manter uma referência a arquivos locais entre sessões — selecione-o novamente para visualizar.',
  'reconnect.buttonHandle': 'Reconectar arquivo',
  'reconnect.buttonSession': 'Escolher arquivo novamente',
  'reconnect.defaultLabel': 'Arquivo inserido anteriormente',

  'error.unrecognized': 'Não foi possível reconhecer essa entrada. Tente um link direto, um trecho de <iframe>, ou solte/escolha um arquivo.',
  'error.readFailed': 'Não foi possível ler esse arquivo.',
  'error.saveFailed': 'Inserido, mas não foi possível salvar para a próxima vez.',

  'settings.title': 'Configurações',
  'settings.open': 'Configurações',
  'settings.close': 'Fechar configurações',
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

  'settings.reconnectAll': 'Reconectar todos os arquivos',
  'settings.autoplaySpeed': 'Duração do slide',
  'settings.autoplaySpeed.seconds': '{n} s',
};

export default pt_BR;
