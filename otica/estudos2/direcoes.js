export const direcoes = [
  {
    id: "revelar",
    nome: "Do traço à experiência",
    resumo:
      "Uma tela em perspectiva ganha conteúdo quando você move o controle.",
    servicos: "Um índice visual para explorar cada possibilidade.",
  },
  {
    id: "dupla",
    nome: "Presença em dobro",
    resumo:
      "Notebook e celular em uma composição azul, conectando as duas experiências.",
    servicos: "Um seletor de formatos com a demonstração em destaque.",
  },
  {
    id: "conversa",
    nome: "Tudo começa com uma conversa",
    resumo: "Uma conversa em volume muda de assunto conforme a sua ideia.",
    servicos: "Pedidos em linguagem simples conduzem aos exemplos.",
  },
  {
    id: "modulos",
    nome: "Peça por peça",
    resumo:
      "Quatro módulos com profundidade: toque para escolher o que quer construir.",
    servicos: "Uma biblioteca de possibilidades com linhas expansíveis.",
  },
  {
    id: "arquivo",
    nome: "Seu próximo capítulo",
    resumo:
      "Arquivos digitais se abrem em um cenário escuro, com movimento discreto.",
    servicos: "Um carrossel editorial de experiências para experimentar.",
  },
  {
    id: "cubo",
    nome: "Outras faces da sua ideia",
    resumo:
      "Um cubo de interfaces gira para mostrar quatro formas de uma ideia acontecer.",
    servicos: "Uma coleção de exemplos, com leitura e interação por escolha.",
  },
];
export const linkDirecao = (id) =>
  id ? `?direcao=${id}&motion=full` : "?capas=novas";
