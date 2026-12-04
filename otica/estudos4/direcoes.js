export const caminhos = [
  {
    id: "ponto",
    nome: "O ponto de partida",
    resumo:
      "Azul, um cursor em volume e uma seleção que dá lugar ao seu próximo projeto.",
    servicos: "Um índice de possibilidades com uma experiência por vez.",
  },
  {
    id: "dobras",
    nome: "Uma ideia se desdobra",
    resumo:
      "Uma interface se abre em três planos. A ideia ganha espaço e profundidade.",
    servicos:
      "Uma apresentação aberta, com navegação entre os quatro formatos.",
  },
  {
    id: "compor",
    nome: "Peça a peça, seu projeto",
    resumo:
      "Uma tela é construída diante de você, a partir de conteúdo, interface e interação.",
    servicos: "Da necessidade ao exemplo, em uma composição compacta.",
  },
  {
    id: "adaptar",
    nome: "Feito para cada tela",
    resumo: "Uma janela em perspectiva muda de formato: do site ao aplicativo.",
    servicos: "Uma experiência em destaque e escolhas na lateral.",
  },
  {
    id: "abrir",
    nome: "Abra novas possibilidades",
    resumo:
      "Uma abertura escura e uma interface que se revela como páginas de um projeto.",
    servicos: "Um catálogo claro de serviços, com demonstrações abertas.",
  },
  {
    id: "juntos",
    nome: "Da sua ideia para o mundo",
    resumo:
      "Dois cursores, uma mesma interface. O projeto ganha forma com você.",
    servicos:
      "Escolhas em linguagem simples e exemplos do que podemos desenvolver.",
  },
];
export const linkCaminho = (id) =>
  id ? `?criacao=${id}&motion=full` : "?capas=construcao";
