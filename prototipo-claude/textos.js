import { servicos as origem } from "./base/selecionada/servicos.js";
import { CONTACT } from "./base/src/content.js";

// Todo o texto do protótipo fica aqui, para ser lido e ajustado de uma vez.
export const CAPA = {
  titulo: ["Software sob", "medida para", "o seu negócio."],
  texto:
    "Sites, sistemas, aplicativos e automações que tiram o trabalho repetido da sua equipe. E treinamento em IA para ela usar no dia a dia.",
};

const porServico = {
  sites: {
    missao: "Monte o orçamento de uma viagem em grupo.",
    capa: ["Um site que", "traz pedidos", "de orçamento."],
    resumo:
      "O cliente entende sua oferta, compara as opções e manda o pedido com o que sua equipe precisa para responder.",
    titulo: "Da visita ao pedido, sem perder o cliente.",
    texto:
      "Quem chega entende sua oferta, compara as opções e simula o valor. O pedido já vem com o que sua equipe precisa para responder.",
    entregas: ["Sites institucionais", "Páginas de campanha", "Lojas e simuladores de orçamento"],
    acao: "Quero um site assim",
    exemplo: "Site de viagens",
    passos: ["Abra o roteiro da viagem.", "Agora mude o número de viajantes em Orçamento.", "O total acompanhou o grupo."],
    assunto: "um site",
    dica: "Ex.: queremos mostrar nosso catálogo e receber pedidos de orçamento pelo site.",
  },
  systems: {
    missao: "Marque um atendimento e ache na agenda da equipe.",
    capa: ["Sua operação", "fora das", "planilhas."],
    resumo:
      "Pedidos, documentos e prazos no mesmo sistema. Quem atende vê o histórico. Quem coordena vê o que está parado.",
    titulo: "Todo mundo olhando para a mesma informação.",
    texto:
      "Pedidos, documentos e prazos no mesmo sistema. Quem atende vê o histórico. Quem coordena vê o que está parado.",
    entregas: ["Portais e painéis de operação", "Ferramentas feitas para o seu processo", "Integração com o que você já usa"],
    acao: "Quero organizar minha operação",
    exemplo: "Central de serviços",
    passos: ["Agende um atendimento.", "Agora abra a Agenda, no menu do sistema.", "O horário já está na agenda da equipe."],
    assunto: "um sistema",
    dica: "Ex.: a agenda da equipe fica em duas planilhas e os horários se sobrepõem.",
  },
  apps: {
    missao: "Reserve um lugar no evento pelo celular.",
    capa: ["Seu serviço", "no bolso", "do cliente."],
    resumo:
      "Ele reserva, acompanha e consulta pelo celular. Sua equipe recebe tudo no sistema, sem confirmar por mensagem.",
    titulo: "O cliente resolve pelo celular.",
    texto:
      "Ele escolhe, reserva e acompanha sozinho. Sua equipe recebe os dados no sistema e para de confirmar tudo por mensagem.",
    entregas: ["Aplicativos para clientes", "Reservas, pedidos e autoatendimento", "Aplicativos para equipes em campo"],
    acao: "Quero um aplicativo",
    exemplo: "Aplicativo de eventos",
    passos: ["Explore o encontro no celular.", "Escolha o dia e simule a reserva.", "Reservado. O ingresso saiu do aplicativo."],
    assunto: "um aplicativo",
    dica: "Ex.: a equipe precisa registrar as vistorias pelo celular, mesmo fora do escritório.",
  },
  ai: {
    missao: "Deixe a IA conferir uma nota fiscal.",
    capa: ["A IA confere.", "Sua equipe", "decide."],
    resumo:
      "A automação faz a parte repetida e separa o que foge da regra. A decisão continua com quem conhece o negócio.",
    titulo: "Menos conferência manual. Mais controle.",
    texto:
      "A IA lê a nota fiscal e compara com o pedido de compra. O que bate, segue. O que não bate vai para a sua equipe, com o motivo.",
    entregas: ["Leitura de notas e documentos", "Cadastro sem digitar duas vezes", "Alertas com o motivo de cada diferença"],
    acao: "Quero automatizar uma tarefa",
    exemplo: "Auditor de notas fiscais",
    passos: ["Peça para a IA conferir a nota.", "Veja a diferença e decida o próximo passo.", "Ajuste os números para a sua rotina."],
    assunto: "IA e automações",
    dica: "Ex.: alguém passa a manhã copiando pedidos do e-mail para o sistema.",
  },
  training: {
    missao: "Decida se a resposta da IA pode ir ao cliente.",
    capa: ["Sua equipe", "usando IA", "com critério."],
    resumo:
      "Oficinas com as tarefas da sua empresa. A equipe pratica, erra no exercício e aprende a conferir antes de enviar.",
    titulo: "Sua equipe sabe quando corrigir a IA?",
    texto:
      "A oficina usa as tarefas da sua empresa. Em vendas, por exemplo, a equipe aprende a achar o desconto que a IA inventou antes que ele chegue ao cliente.",
    entregas: ["Exercícios com as regras de cada área", "Instruções prontas para reutilizar", "Roteiro de conferência antes do envio"],
    acao: "Quero treinar minha equipe",
    exemplo: "Oficina de vendas",
    passos: ["Leia a regra e decida: enviar ou corrigir?", "Veja o motivo e tente o próximo.", "Instrução copiada. Pode usar hoje."],
    assunto: "treinamento em IA",
    dica: "Ex.: o comercial já usa IA nas propostas, mas os preços saem errados.",
  },
  mentoring: {
    missao: "Compare o resultado do teste em duas áreas.",
    capa: ["Descubra onde", "a IA vale", "o investimento."],
    resumo:
      "Escolhemos uma tarefa, medimos como ela funciona hoje e comparamos com um teste. Você decide com números.",
    titulo: "Antes de investir em IA, faça um teste.",
    texto:
      "Escolhemos uma tarefa, medimos como ela funciona hoje e comparamos com um teste pequeno. Às vezes a resposta é ampliar. Às vezes é parar.",
    entregas: ["Escolha da primeira tarefa", "Teste acompanhado com a sua equipe", "Medição e próximo passo"],
    acao: "Quero uma mentoria em IA",
    exemplo: "Plano de teste",
    passos: ["Escolha uma área e veja o resultado do teste.", "Compare: cada área pede uma decisão diferente."],
    assunto: "mentoria em IA",
    dica: "Ex.: temos três ideias de uso de IA e só dá para começar por uma.",
  },
};

export const SERVICOS = origem.map((s) => ({ ...s, ...porServico[s.id] }));
export const servicoPorId = (id) => SERVICOS.find((s) => s.id === id);

export const ETAPAS = [
  {
    nome: "Entender",
    resumo: "Primeiro, vemos onde o trabalho trava.",
    gente: "Conversa com quem faz a tarefa e acompanha como ela acontece hoje.",
    voce: "Mostra a rotina do jeito que ela é, sem precisar preparar nada.",
    recebe: "Um objetivo claro e um jeito de medir a melhora.",
  },
  {
    nome: "Planejar",
    resumo: "Você vê o caminho antes de decidir.",
    gente: "Compara as opções e desenha as telas do que vai ser feito.",
    voce: "Escolhe o caminho e tira as dúvidas antes de aprovar.",
    recebe: "Uma proposta escrita, com entregas, prazos e valor.",
  },
  {
    nome: "Construir",
    resumo: "Fazemos por partes, com a sua equipe testando.",
    gente: "Entrega versões que já funcionam e corrige o que aparecer.",
    voce: "Usa no trabalho e aponta o que precisa mudar.",
    recebe: "A primeira versão na mão da equipe.",
  },
  {
    nome: "Medir",
    resumo: "No fim, conferimos se melhorou mesmo.",
    gente: "Compara o resultado com o ponto de partida.",
    voce: "Decide o que manter, corrigir ou ampliar.",
    recebe: "O resultado medido e o próximo passo.",
  },
];

// [pergunta, resposta, palavras que a pessoa pode usar para procurar]
export const PERGUNTAS = [
  ["Preciso chegar com o projeto pronto?", "Não. Basta contar qual tarefa incomoda. Definimos juntos os primeiros passos.", "ideia começar comecar escopo requisito documento briefing pronto"],
  ["Quanto custa e quanto tempo leva?", "Depende da tarefa, das ferramentas envolvidas e do tamanho da equipe. Avaliamos isso primeiro e mandamos a proposta com entregas, prazos e valores por escrito.", "preço preco valor orçamento orcamento custo caro barato prazo demora tempo investimento pagar"],
  ["Vocês integram com o que eu já uso?", "Na maioria das vezes, dá para integrar. Antes de prometer, verificamos o que cada sistema permite e quais acessos são necessários.", "integração integracao integrar api erp crm planilha excel sistema conectar"],
  ["Treinamento ou mentoria: qual escolher?", "Treinamento é para a equipe praticar as tarefas dela com IA. Mentoria é para quem precisa decidir onde aplicar IA e quer testar antes de investir.", "curso aula oficina consultoria chatgpt ensinar equipe diferença"],
  ["Como sei se vale a pena automatizar?", "Contamos quantas vezes a tarefa se repete, quanto tempo leva e quanto retrabalho gera. Depois comparamos com um teste, somando a revisão e o custo das ferramentas.", "automação automacao robô robo retorno economia vale pena"],
  ["Preciso compartilhar dados de clientes?", "Para a primeira conversa, não. Descreva a tarefa com um exemplo fictício. Se o projeto precisar de dados reais, combinamos o acesso antes.", "lgpd privacidade segurança seguranca sigilo confidencial dados senha acesso"],
];

// A mensagem cumprimenta pelo horário de quem escreve.
export function saudacao(agora = new Date()) {
  const h = agora.getHours();
  return h >= 5 && h < 12 ? "Bom dia" : h >= 12 && h < 18 ? "Boa tarde" : "Boa noite";
}

export function montarMensagem({ servico, tarefa, nome }) {
  const s = servicoPorId(servico);
  const partes = [
    `Olá, ${saudacao().toLowerCase()}! Quero conversar sobre ${s ? `*${s.assunto}*` : "um projeto"}.`,
  ];
  if (tarefa.trim()) partes.push(`Hoje funciona assim: ${tarefa.trim()}`);
  if (nome.trim()) partes.push(`Meu nome é ${nome.trim()}.`);
  return partes.join("\n\n");
}
export const linkWhatsapp = (texto) => CONTACT.whatsappHref + "?text=" + encodeURIComponent(texto);
export const TELEFONE = CONTACT.display;
