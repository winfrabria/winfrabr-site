export const alternativas = [
  {
    id: "vitrine",
    nome: "Presença que se vê",
    resumo:
      "Uma vitrine digital em perspectiva, com um site de objetos e acabamentos que mudam.",
    servicos: "Quatro experiências em uma coleção de interfaces.",
  },
  {
    id: "aprender",
    nome: "Conhecimento em movimento",
    resumo:
      "Uma plataforma de aulas ocupa o palco, com camadas e progresso de aprendizagem.",
    servicos: "Um índice vertical com plataformas, sites, apps e automações.",
  },
  {
    id: "fluxo",
    nome: "Da intenção à ação",
    resumo:
      "Um documento atravessa um fluxo e se transforma em informação organizada.",
    servicos: "Um caminho visual entre a necessidade e o exemplo funcionando.",
  },
  {
    id: "mobilidade",
    nome: "Uma ideia no bolso",
    resumo:
      "Um aplicativo de mobilidade em uma composição central, com mapa e rotas.",
    servicos: "Formatos em faixas horizontais, com uma prévia por vez.",
  },
  {
    id: "comando",
    nome: "Começa com uma escolha",
    resumo:
      "Um menu de possibilidades com busca e um configurador de produtos em profundidade.",
    servicos: "Uma mesa de experimentos com seleção por necessidade.",
  },
  {
    id: "galeria",
    nome: "Produtos em cena",
    resumo:
      "Uma galeria de interfaces gira em perspectiva para mostrar produtos diferentes.",
    servicos: "Um portfólio demonstrativo com navegação entre quatro formatos.",
  },
];
export const linkAlternativa = (id) =>
  id ? `?alternativa=${id}&motion=full` : "?capas=explorar";
