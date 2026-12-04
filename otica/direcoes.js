export const direcoes = [
  {
    id: 'camadas',
    nome: 'Do traço ao site',
    tipo: 'Criação de sites',
    titulo: ['Do desenho', 'ao site.'],
    texto:
      'Veja uma página de arquitetura passar do esboço ao site que o visitante usa.',
    acao: ['Montar a página', 'Ver as camadas'],
    status: [
      'Estrutura, conteúdo e identidade em três planos.',
      'As três camadas formam a página inicial do estúdio.',
    ],
    marcas: 'assinaturas',
    clientes: 'Quem escolheu a WinfraBR',
    seletor: 'lista',
    servicos: 'O que criamos',
    primeiro: 'sites',
  },
  {
    id: 'agenda',
    nome: 'Um horário no bolso',
    tipo: 'Aplicativos sob medida',
    titulo: ['Seu serviço,', 'no celular.'],
    texto:
      'Um app próprio pode colocar a agenda na mão de quem marca um horário. Experimente reservar as 14h30.',
    acao: ['Reservar 14h30', 'Liberar horário'],
    status: [
      'O aplicativo mostra os horários livres de quarta-feira.',
      'O app reservou as 14h30 e gerou o comprovante.',
    ],
    marcas: 'pares',
    clientes: 'Empresas que atendemos',
    seletor: 'fichas',
    servicos: 'Experimente os produtos',
    primeiro: 'apps',
  },
  {
    id: 'assinatura',
    nome: 'Uma aprovação por escrito',
    tipo: 'Sistemas sob medida',
    titulo: ['Um documento,', 'uma aprovação.'],
    texto:
      'Um portal próprio reúne o arquivo, a revisão e a decisão de quem aprova. Veja o que muda ao liberar uma versão.',
    acao: ['Aprovar documento', 'Reabrir revisão'],
    status: [
      'A versão 2 aguarda a revisão da equipe.',
      'A aprovação ficou registrada na versão 2 do documento de exemplo.',
    ],
    marcas: 'indice',
    clientes: 'O nosso portfólio de clientes',
    seletor: 'acordeao',
    servicos: 'Soluções por necessidade',
    primeiro: 'systems',
  },
  {
    id: 'fluxo',
    nome: 'Uma mensagem vira tarefa',
    tipo: 'Automação de software',
    titulo: ['Da mensagem', 'à tarefa.'],
    texto:
      'Conectamos a caixa de entrada ao fluxo da equipe. Acompanhe um pedido de segunda via até o Financeiro.',
    acao: ['Executar o fluxo', 'Reiniciar o fluxo'],
    status: [
      'Uma nova mensagem aguarda classificação.',
      'A regra identificou a fatura e criou uma tarefa para o Financeiro.',
    ],
    marcas: 'trilho',
    clientes: 'Quem trabalha com a gente',
    seletor: 'abas',
    servicos: 'Software em ação',
    primeiro: 'ai',
  },
  {
    id: 'loja',
    nome: 'Uma loja para experimentar',
    tipo: 'Lojas e experiências web',
    titulo: ['O produto', 'na sua mão.'],
    texto:
      'Criamos lojas em que o cliente pode girar o produto e escolher o acabamento antes da compra.',
    acao: ['Escolher aço natural', 'Escolher azul cobalto'],
    status: [
      'Garrafa de 500 ml com acabamento azul cobalto.',
      'A prévia da loja agora mostra a garrafa em aço natural.',
    ],
    marcas: 'selos',
    clientes: 'Marcas da casa',
    seletor: 'menu',
    servicos: 'Qual é o seu projeto?',
    primeiro: 'sites',
  },
  {
    id: 'busca',
    nome: 'A resposta com a fonte',
    tipo: 'Busca em documentos',
    titulo: ['Uma pergunta.', 'A fonte certa.'],
    texto:
      'Seu time pode consultar um guia interno e abrir o trecho que sustenta a resposta. Veja uma consulta demonstrativa.',
    acao: ['Consultar os formatos', 'Voltar à pergunta'],
    status: [
      'A pergunta é quais formatos de anexo o portal aceita.',
      'Resposta encontrada no guia de anexos, página 2. PDF e PNG.',
    ],
    marcas: 'busca',
    clientes: 'Diretório de clientes',
    seletor: 'assuntos',
    servicos: 'Por onde começar?',
    primeiro: 'ai',
  },
];
const anteriores = {
  formatos: 'camadas',
  frequencia: 'agenda',
  revisao: 'assinatura',
  automacao: 'fluxo',
  legendas: 'loja',
  votacao: 'busca',
};
const id = new URLSearchParams(location.search).get('capa');
export const direcaoAtual = direcoes.find(
  (d) => d.id === (anteriores[id] || id),
);
export const principal = {
  id: 'inscricao',
  nome: 'Do site ao sistema.',
  tipo: 'Sites e software sob medida',
  acao: ['Simular inscrição', 'Desfazer inscrição'],
  status: [
    'Demonstração de uma inscrição no site do festival.',
    'Inscrição confirmada. A lista da equipe passou de 2 para 3.',
  ],
  marcas: 'parede',
  clientes: 'Clientes da WinfraBR',
  seletor: 'lista',
  servicos: 'Especialidades.',
  primeiro: 'ai',
};
export function linkDirecao(id) {
  const p = new URLSearchParams();
  if (id) p.set('capa', id);
  else p.set('capas', 'todas');
  const m = new URLSearchParams(location.search).get('motion');
  if (m) p.set('motion', m);
  return '?' + p;
}
