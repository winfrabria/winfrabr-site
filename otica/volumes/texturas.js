// Interfaces originais para estas cenas. Nenhuma representa trabalho de cliente.
import * as THREE from "three";
const azul = "#315df4",
  tinta = "#181b22",
  claro = "#f5f2ea";
const fontes = [];
export async function prepararFontes() {
  await Promise.all([
    document.fonts.load("500 24px Manrope"),
    document.fonts.load('italic 400 24px "Instrument Serif"'),
  ]);
}
function caixa(c, x, y, w, h, r, cor) {
  c.fillStyle = cor;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}
function linha(c, x, y, x2, y2, cor = "#d8d9dc", n = 1) {
  c.strokeStyle = cor;
  c.lineWidth = n;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(x2, y2);
  c.stroke();
}
function texto(c, t, x, y, s = 26, cor = tinta, peso = 500, fonte = "Manrope") {
  c.font = `${peso} ${s}px ${fonte}`;
  c.fillStyle = cor;
  c.fillText(t, x, y);
}
function seta(c, x, y, cor = azul, s = 25) {
  linha(c, x, y + s, x + s, y, cor, 3);
  linha(c, x + 3, y, x + s, y, cor, 3);
  linha(c, x + s, y, x + s, y + s - 3, cor, 3);
}
function ponto(c, x, y, r, cor) {
  c.fillStyle = cor;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}
function cabecalho(c, nome, w = 1440) {
  caixa(c, 0, 0, w, 900, 0, claro);
  texto(c, nome, 56, 74, 34, tinta, 700);
  texto(c, "Sobre", w - 490, 70, 20);
  texto(c, "Projetos", w - 360, 70, 20);
  caixa(c, w - 202, 30, 148, 60, 30, tinta);
  texto(c, "Converse", w - 175, 69, 20, "#fff");
  linha(c, 50, 114, w - 50, 114, "#d4d1c9");
}
function rodape(c, txt, w = 1440) {
  texto(c, txt, 56, 847, 20, "#6a6d74");
  linha(c, 56, 795, w - 56, 795, "#d1d3d7");
  seta(c, w - 82, 823, tinta, 25);
}
function grafico(c, x, y, w, h, dark = false) {
  const ink = dark ? "#f3f4f7" : azul;
  c.save();
  c.translate(x + w / 2, y + h / 2);
  c.rotate(-0.15);
  for (let i = 0; i < 7; i++) {
    c.strokeStyle = i === 3 ? ink : dark ? "#505871" : "#bdcafa";
    c.lineWidth = 9;
    c.beginPath();
    c.ellipse(
      0,
      0,
      w * 0.24 + i * 8,
      h * 0.19 + i * 10,
      Math.PI / 4,
      0,
      Math.PI * 2,
    );
    c.stroke();
  }
  c.restore();
}
function siteEditorial(c) {
  cabecalho(c, "INTERVALO®");
  texto(c, "ESTÚDIO INDEPENDENTE / DESIGN & CULTURA", 56, 172, 18, "#626773");
  texto(c, "Novas formas", 52, 295, 105, tinta, 450);
  texto(c, "de ver o mundo.", 52, 405, 105, tinta, 450);
  caixa(c, 850, 150, 535, 585, 20, azul);
  texto(c, "EN", 882, 332, 174, "#fff", 650);
  texto(c, "TRE", 882, 485, 174, "#fff", 650);
  linha(c, 888, 535, 1345, 535, "#95acff", 2);
  texto(c, "Ideias encontram pessoas.", 888, 588, 26, "#d8e2ff");
  seta(c, 1285, 624, "#fff", 49);
  texto(c, "Ideias que saem do papel.", 60, 503, 29);
  texto(c, "Design que encontra as pessoas.", 60, 546, 29);
  caixa(c, 57, 620, 250, 75, 37, tinta);
  texto(c, "Conheça o estúdio", 84, 667, 23, "#fff");
  seta(c, 343, 645, tinta, 26);
  texto(c, "01 / IDENTIDADE", 880, 705, 19, "#fff");
  rodape(c, "Direção criativa. Estratégia. Experiências.");
}
function publicador(c, phase = 0) {
  caixa(c, 0, 0, 1440, 900, 0, "#f2f4f7");
  caixa(c, 0, 0, 250, 900, 0, "#171c2a");
  texto(c, "EDITA", 42, 82, 42, "#fff", 650);
  texto(c, "Seu conteúdo, publicado.", 42, 122, 15, "#aeb7cf");
  ["Visão geral", "Conteúdos", "Biblioteca", "Comunidade"].forEach((x, i) => {
    if (i === 1) caixa(c, 23, 215 + i * 66, 203, 51, 9, azul);
    texto(c, x, 47, 250 + i * 66, 21, i === 1 ? "#fff" : "#aeb7cf");
  });
  texto(c, "Olá, vamos criar?", 302, 88, 45, tinta, 550);
  texto(
    c,
    "Um espaço para transformar conhecimento em conteúdo.",
    304,
    130,
    21,
    "#687085",
  );
  caixa(c, 302, 183, 1080, 100, 14, "#fff");
  texto(c, "Seu próximo artigo", 330, 222, 25);
  texto(
    c,
    phase ? "Prévia pronta para revisão" : "Rascunho salvo neste exemplo",
    330,
    254,
    18,
    "#697183",
  );
  caixa(c, 1170, 207, 180, 52, 26, azul);
  texto(c, phase ? "Revisar" : "Ver prévia", 1204, 242, 20, "#fff");
  caixa(c, 302, 312, 690, 515, 16, "#fff");
  texto(c, "IDEIAS QUE MERECEM SER LIDAS", 337, 362, 16, azul, 700);
  texto(c, "O começo de", 334, 440, 58, tinta, 500);
  texto(c, "uma boa história.", 334, 505, 58, tinta, 500);
  texto(
    c,
    "Uma página em branco. Mil possibilidades.",
    338,
    563,
    24,
    "#657084",
  );
  [0, 1, 2, 3].forEach((i) =>
    caixa(c, 338, 610 + i * 32, i === 3 ? 360 : 580, 10, 5, "#e7eaf0"),
  );
  caixa(c, 1020, 312, 362, 250, 16, azul);
  texto(c, "A sua voz.", 1050, 368, 30, "#fff");
  texto(c, "O seu espaço.", 1050, 413, 30, "#fff");
  texto(
    c,
    phase ? "Pronto para revisar" : "Continue a sua história",
    1050,
    496,
    20,
    "#e6ecff",
  );
  seta(c, 1317, 515, "#fff", 22);
  caixa(c, 1020, 587, 362, 240, 16, "#fff");
  texto(c, "Na sequência", 1050, 636, 25);
  ["Definir o conteúdo", "Revisar a experiência", "Colocar no ar"].forEach(
    (s, i) => {
      ponto(c, 1060, 680 + i * 47, 7, i === 0 ? azul : "#ccd3e3");
      texto(c, s, 1082, 688 + i * 47, 18, "#657084");
    },
  );
}
function etapa(c, id, phase = 0) {
  caixa(c, 0, 0, 720, 900, 0, id === 1 ? azul : "#fff");
  const ink = id === 1 ? "#fff" : tinta;
  const muted = id === 1 ? "#d6deff" : "#717a8b";
  texto(
    c,
    ["01 / NO SEU SITE", "02 / NO SEU SOFTWARE", "03 / PARA SEU CLIENTE"][id],
    47,
    80,
    20,
    muted,
    600,
  );
  texto(
    c,
    ["Um novo", "Cada pedido,", "Uma proposta"][id],
    45,
    184,
    56,
    ink,
    550,
  );
  texto(c, ["projeto.", "um caminho.", "pronta."][id], 45, 251, 56, ink, 550);
  if (id === 0) {
    ["Nome", "O que você precisa?", "Conte a sua ideia"].forEach((t, i) => {
      texto(c, t, 49, 340 + i * 125, 22, ink);
      caixa(c, 47, 358 + i * 125, 626, 70, 12, "#f0f2f6");
      texto(
        c,
        [
          "Estúdio independente",
          "Um site e uma área exclusiva",
          "Queremos criar uma experiência...",
        ][i],
        67,
        400 + i * 125,
        20,
        muted,
      );
    });
    caixa(c, 47, 758, 626, 82, 14, azul);
    texto(c, "Solicitar orçamento", 170, 811, 30, "#fff");
  }
  if (id === 1) {
    [
      "Receber a solicitação",
      "Organizar as informações",
      "Preparar a proposta",
    ].forEach((t, i) => {
      caixa(
        c,
        48,
        345 + i * 135,
        624,
        105,
        15,
        i <= phase ? "#fff" : "#496ff6",
      );
      ponto(c, 91, 397 + i * 135, 18, i <= phase ? azul : "#a5b8ff");
      texto(c, t, 132, 406 + i * 135, 25, i <= phase ? tinta : "#fff");
    });
    texto(c, "Uma rotina feita para o seu negócio.", 49, 825, 21, "#d8e1ff");
  }
  if (id === 2) {
    caixa(c, 48, 330, 624, 374, 14, "#f4f3ef");
    texto(c, "PROPOSTA / DEMONSTRAÇÃO", 78, 379, 17, "#697183");
    texto(c, "Sua ideia ganha", 78, 461, 41);
    texto(c, "um próximo passo.", 78, 518, 41);
    linha(c, 79, 563, 638, 563);
    ["Escopo organizado", "Etapas claras"].forEach((t, i) => {
      ponto(c, 91, 606 + i * 45, 7, azul);
      texto(c, t, 114, 614 + i * 45, 22, "#697183");
    });
    caixa(c, 48, 754, 624, 84, 14, tinta);
    texto(c, "Revisar proposta", 204, 809, 28, "#fff");
  }
}
function paginaLonga(c) {
  const w = 1200;
  caixa(c, 0, 0, w, 2100, 0, "#f7f4ed");
  texto(c, "DOBRA®", 54, 83, 39, tinta, 700);
  texto(c, "Estúdio       Projetos       Contato", 660, 79, 24);
  linha(c, 54, 123, 1146, 123, "#ccc8be");
  texto(c, "DESIGN PARA NOVOS PONTOS DE VISTA", 56, 198, 21, "#6e716f");
  texto(c, "O comum", 46, 343, 136, tinta, 450);
  texto(c, "pode esperar.", 46, 490, 136, tinta, 450);
  caixa(c, 56, 548, 1088, 355, 12, azul);
  texto(c, "Aa", 108, 831, 290, "#fff", 450);
  texto(c, "Novas ideias.", 570, 698, 60, "#fff");
  texto(c, "Outros sentidos.", 570, 771, 60, "#fff");
  seta(c, 1050, 815, "#fff", 38);
  texto(c, "Um estúdio de ideias em movimento.", 65, 993, 56);
  texto(
    c,
    "Identidade, estratégia e experiências digitais.",
    65,
    1060,
    32,
    "#6e716f",
  );
  caixa(c, 56, 1150, 512, 450, 12, "#20232c");
  texto(c, "01", 90, 1220, 30, "#fff");
  texto(c, "NOVAS", 90, 1330, 80, "#fff", 500);
  texto(c, "FORMAS.", 90, 1430, 80, "#fff", 500);
  seta(c, 475, 1514, "#fff", 40);
  caixa(c, 598, 1150, 546, 450, 12, "#e8e5de");
  texto(c, "02", 632, 1220, 30);
  for (let i = 0; i < 5; i++) {
    linha(c, 644 + i * 80, 1280, 730 + i * 75, 1500, azul, 12);
  }
  texto(c, "Vamos criar algo", 58, 1775, 79);
  texto(c, "que faça sentido.", 58, 1875, 79);
  caixa(c, 57, 1952, 1086, 99, 20, tinta);
  texto(c, "Comece uma conversa", 94, 2016, 34, "#fff");
  seta(c, 1053, 1986, "#fff", 38);
}
function celular(c, phase = 0, nome = "MIRA") {
  caixa(c, 0, 0, 720, 1440, 0, claro);
  texto(c, "9:41", 52, 69, 24, tinta, 700);
  texto(c, "•••", 608, 67, 24);
  texto(c, nome, 48, 174, 48, tinta, 700);
  ponto(c, 634, 157, 29, azul);
  texto(c, "SUAS IDEIAS, NO MESMO LUGAR", 50, 245, 21, "#71737d");
  texto(c, "Crie espaço", 44, 338, 71, tinta, 500);
  texto(c, "para o novo.", 44, 420, 71, tinta, 500);
  caixa(c, 45, 485, 630, 381, 25, azul);
  texto(c, "Seu próximo projeto", 80, 550, 32, "#fff");
  texto(c, "12", 75, 717, 138, "#fff", 450);
  texto(c, "ideias reunidas", 277, 652, 29, "#e6ecff");
  texto(c, "para começar.", 277, 695, 29, "#e6ecff");
  linha(c, 80, 763, 635, 763, "#8da6ff", 2);
  texto(
    c,
    phase ? "Uma nova ideia foi adicionada" : "Ideias que ganham forma",
    80,
    830,
    22,
    "#fff",
  );
  texto(c, "A sua coleção", 50, 956, 37);
  texto(c, "Ver tudo", 550, 952, 22, azul);
  ["Primeiro esboço", "Referências", "Próximo passo"].forEach((t, i) => {
    caixa(c, 47, 993 + i * 102, 626, 84, 14, "#fff");
    caixa(c, 64, 1008 + i * 102, 54, 54, 12, i === phase ? azul : "#e1e8ff");
    texto(c, t, 138, 1045 + i * 102, 26);
    seta(c, 621, 1028 + i * 102, "#69748c", 18);
  });
  linha(c, 0, 1335, 720, 1335, "#d9d9d8");
  texto(c, "Início", 78, 1394, 23, azul);
  texto(c, "Projetos", 299, 1394, 23, "#73777d");
  texto(c, "Perfil", 569, 1394, 23, "#73777d");
}
function comunidade(c, phase = 0) {
  cabecalho(c, "CÍRCULO");
  texto(c, "UM ESPAÇO PARA ENCONTRAR IDEIAS", 56, 176, 20, "#6b707b");
  texto(c, "Boas ideias.", 54, 294, 105);
  texto(c, "Em companhia.", 54, 410, 105);
  caixa(c, 890, 154, 492, 566, 25, "#e2e8fa");
  texto(c, "Sua próxima", 922, 236, 39);
  texto(c, "coleção de ideias.", 922, 290, 39);
  [
    "Referências visuais",
    "Primeiros rascunhos",
    "Novas possibilidades",
  ].forEach((t, i) => {
    caixa(c, 922, 337 + i * 86, 426, 68, 13, i === phase ? azul : "#fff");
    texto(c, t, 946, 380 + i * 86, 23, i === phase ? "#fff" : tinta);
  });
  texto(c, "CRIAR. TROCAR. CONSTRUIR.", 923, 654, 22, azul, 700);
  texto(c, "Um site e um aplicativo conectados.", 60, 502, 28, "#697183");
  texto(c, "A mesma experiência, em qualquer tela.", 60, 547, 28, "#697183");
  caixa(c, 57, 618, 310, 78, 39, azul);
  texto(
    c,
    phase ? "Sua ideia foi escolhida" : "Explore as possibilidades",
    83,
    668,
    22,
    "#fff",
  );
  rodape(c, "Ideias originais, construídas em conjunto.");
}
function mini(c, phase = 0) {
  caixa(c, 0, 0, 720, 1440, 0, "#f6f3ec");
  texto(c, "9:41", 52, 69, 24, tinta, 700);
  texto(c, "CÍRCULO", 46, 174, 47, tinta, 650);
  ponto(c, 634, 157, 27, azul);
  texto(c, "Uma troca.", 43, 305, 75);
  texto(c, "Novas ideias.", 43, 389, 75);
  caixa(c, 45, 458, 630, 465, 27, azul);
  texto(c, "SEU PRÓXIMO ENCONTRO", 81, 520, 20, "#d8e1ff");
  texto(c, "Design em", 76, 612, 57, "#fff");
  texto(c, "conversa.", 76, 683, 57, "#fff");
  linha(c, 82, 738, 633, 738, "#809aff", 2);
  texto(
    c,
    phase ? "Nova coleção recebida" : "Quarta / 16:00",
    81,
    799,
    31,
    "#fff",
  );
  caixa(c, 80, 839, 555, 51, 25, "#fff");
  texto(
    c,
    phase ? "Explorar a coleção" : "Conhecer o encontro",
    169,
    873,
    23,
    azul,
  );
  texto(c, "Para explorar", 46, 1020, 38);
  ["Referências visuais", "Novas possibilidades"].forEach((s, i) => {
    caixa(c, 45, 1063 + i * 125, 630, 102, 18, "#fff");
    ponto(c, 90, 1114 + i * 125, 20, i === phase ? azul : "#d2dcfc");
    texto(c, s, 135, 1122 + i * 125, 27);
    seta(c, 619, 1100 + i * 125, azul, 25);
  });
  linha(c, 45, 1352, 675, 1352, "#cccfd3");
  texto(c, "Início      Comunidade      Perfil", 84, 1404, 26, "#757b86");
}
function funcoes(c) {
  caixa(c, 0, 0, 720, 1440, 0, "#242c41");
  texto(c, "O QUE FAZ A IDEIA FUNCIONAR", 47, 100, 21, "#b0c1ff", 600);
  texto(c, "Cada função.", 45, 204, 56, "#fff");
  texto(c, "Do seu jeito.", 45, 275, 56, "#fff");
  [
    "Salvar uma ideia",
    "Organizar a coleção",
    "Compartilhar com a equipe",
  ].forEach((s, i) => {
    caixa(c, 46, 365 + i * 250, 628, 172, 19, i === 1 ? azul : "#394460");
    texto(c, "0" + (i + 1), 77, 418 + i * 250, 23, "#afc1ff");
    texto(c, s, 77, 482 + i * 250, i === 2 ? 28 : 33, "#fff");
    if (i < 2) linha(c, 360, 553 + i * 250, 360, 599 + i * 250, "#93a5d3", 4);
  });
  texto(c, "SOFTWARE SOB MEDIDA", 48, 1322, 25, "#afc1ff");
}
export function criarTextura(tipo, phase = 0) {
  const canvas = document.createElement("canvas");
  canvas.width =
    tipo === "etapa"
      ? 720
      : ["celular", "mini", "funcoes"].includes(tipo)
        ? 720
        : tipo === "longa"
          ? 1200
          : 1440;
  canvas.height = ["celular", "mini", "funcoes"].includes(tipo)
    ? 1440
    : tipo === "longa"
      ? 2100
      : 900;
  const ctx = canvas.getContext("2d");
  ctx.textBaseline = "alphabetic";
  if (tipo === "site") siteEditorial(ctx);
  if (tipo === "publicador") publicador(ctx, phase);
  if (tipo === "etapa") etapa(ctx, Math.floor(phase / 10), phase % 10);
  if (tipo === "longa") paginaLonga(ctx);
  if (tipo === "celular") celular(ctx, phase);
  if (tipo === "comunidade") comunidade(ctx, phase);
  if (tipo === "mini") mini(ctx, phase);
  if (tipo === "funcoes") funcoes(ctx);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.userData.canvas = canvas;
  fontes.push(texture);
  return texture;
}
export function recortarTextura(texture, start, end) {
  const c = document.createElement("canvas");
  const source = texture.userData.canvas;
  c.width = source.width;
  c.height = Math.round(source.height * (end - start));
  c.getContext("2d").drawImage(
    source,
    0,
    source.height * start,
    source.width,
    c.height,
    0,
    0,
    c.width,
    c.height,
  );
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  fontes.push(t);
  return t;
}
export function limparTexturas() {
  for (const t of fontes.splice(0)) t.dispose();
}
export function texturaTeclado() {
  const c = document.createElement("canvas");
  c.width = 1536;
  c.height = 480;
  const x = c.getContext("2d");
  x.font = "26px Manrope";
  x.fillStyle = "#4e5766";
  x.textAlign = "center";
  const rows = [
    "1 2 3 4 5 6 7 8 9 0 − + ⌫",
    "Q W E R T Y U I O P [ ] ↵",
    "A S D F G H J K L ; / ↵ ↵",
    "Z X C V B N M , . ↑ ← ↓ →",
  ];
  rows.forEach((row, r) =>
    row
      .split(" ")
      .forEach((s, i) =>
        x.fillText(s, ((i + 0.5) * 1536) / 13, ((r + 0.5) * 480) / 4 + 9),
      ),
  );
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  fontes.push(t);
  return t;
}
