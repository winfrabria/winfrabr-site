import arquitetura from '../midia/capas/arquitetura.webp';
export async function desenharInterfaces(id) {
  let foto;
  if (id === 'camadas') {
    foto = new Image();
    foto.src = arquitetura;
    await foto.decode();
  }
  await document.fonts.ready;
  const dados = {};
  function prancha(nome, w, h, pintar) {
    const a = document.createElement('canvas');
    a.width = w;
    a.height = h;
    const c = a.getContext('2d');
    function box(x, y, larg, alt, cor, r = 0) {
      c.fillStyle = cor;
      c.beginPath();
      c.roundRect(x, y, larg, alt, r);
      c.fill();
    }
    function txt(
      t,
      x,
      y,
      tam,
      cor = '#1c283c',
      peso = 520,
      fonte = 'Manrope, Arial',
    ) {
      c.font = peso + ' ' + tam + 'px ' + fonte;
      c.fillStyle = cor;
      c.fillText(t, x, y);
    }
    function lin(x, y, larg, cor = '#d1d7e4') {
      box(x, y, larg, 2, cor);
    }
    pintar({ c, box, txt, lin });
    dados[nome] = a;
  }
  function topo(api, marca, sub, w = 920) {
    api.box(0, 0, w, 58, '#e9edf4');
    api.txt(marca, 25, 38, 24, '#283856', 700);
    if (sub) api.txt(sub, w * 0.59, 38, 19, '#51607c', 550);
  }
  if (id === 'camadas') {
    prancha('grade', 920, 590, ({ box, txt, lin }) => {
      box(0, 0, 920, 590, '#e2e9fa');
      txt('01 / Estrutura', 30, 65, 43, '#283e73', 700);
      for (let x = 40; x < 920; x += 75) box(x, 100, 1, 438, '#afbedc');
      for (let y = 110; y < 554; y += 58) lin(32, y, 850, '#afbedc');
      box(50, 155, 290, 202, '#c3cee5');
      box(386, 156, 456, 27, '#b7c5e0');
      box(386, 212, 332, 16, '#c0cde6');
    });
    prancha('tipo', 920, 590, ({ box, txt, lin }) => {
      box(0, 0, 920, 590, '#f5f0e6');
      txt('02 / Identidade', 30, 65, 43, '#66452f', 650);
      lin(30, 91, 850);
      txt('Aa', 30, 305, 186, '#8c5a3f', 430, 'Georgia');
      txt('Títulos e leitura', 42, 382, 32);
      for (const [i, k] of ['#30281e', '#ba8c69', '#fffdf2'].entries())
        box(40 + i * 105, 444, 87, 65, k, 4);
    });
    prancha('site', 920, 590, ({ c, box, txt }) => {
      box(0, 0, 920, 590, '#fbf7ef');
      txt('Vão /', 28, 62, 47, '#332d26', 700);
      txt('Estúdio     Projetos', 604, 52, 23);
      c.drawImage(foto, 374, 99, 540, 420);
      txt('ARQUITETURA', 28, 175, 20, '#766852', 700);
      txt('Casa', 24, 292, 91, '#26251e', 500, 'Georgia');
      txt('Pátio.', 24, 390, 97, '#79563b', 500, 'Georgia');
      txt('Ver o projeto  →', 31, 475, 24);
      txt('Residencial', 32, 560, 22);
      txt('Site do estúdio', 700, 560, 19);
    });
  }
  if (id === 'agenda') {
    for (const e of [0, 1])
      prancha('app' + e, 480, 930, ({ box, txt }) => {
        box(0, 0, 480, 930, '#f6f7fb');
        txt('9:41', 30, 47, 22);
        box(191, 18, 98, 16, '#1c2640', 8);
        txt('hora.', 28, 130, 56, '#243350', 740);
        txt('AGENDAMENTO', 31, 192, 21, '#4256a0', 700);
        txt('Quarta-feira', 25, 273, 60, '#22314f', 680);
        txt('18 de novembro', 30, 325, 32);
        box(26, 375, 428, 225, '#263b75', 24);
        txt('Seu horário', 53, 446, 31, '#dde6ff');
        txt('14h30', 48, 551, 89, '#fff', 660);
        txt(e ? 'Reserva confirmada' : 'Horários disponíveis', 27, 670, 31);
        for (const [i, t] of ['09h00', '14h30', '16h00'].entries()) {
          box(25 + i * 148, 704, 130, 58, i === 1 ? '#cbd9ff' : '#e1e5ef', 15);
          txt(t, 40 + i * 148, 742, 26);
        }
        box(25, 813, 430, 70, e ? '#265342' : '#315df4', 19);
        txt(e ? 'Confirmado ✓' : 'Reservar horário', 55, 859, 30, 'white', 700);
      });
    prancha('dia', 600, 600, ({ box, txt, lin }) => {
      box(0, 0, 600, 600, '#fff9e9');
      box(0, 0, 600, 109, '#3156d9');
      txt('NOVEMBRO', 82, 78, 49, 'white', 720);
      txt('18', 64, 427, 321, '#1d294b', 600);
      lin(30, 475, 540, '#d4cbbd');
      txt('QUARTA-FEIRA', 103, 548, 45, '#283754', 700);
    });
  }
  if (id === 'assinatura') {
    for (const e of [0, 1])
      prancha('prova' + e, 950, 630, ({ c, box, txt, lin }) => {
        box(0, 0, 950, 630, '#fffaf0');
        txt('REVISÃO COMPARTILHADA', 38, 58, 22, '#7b6749', 700);
        txt('Versão 2', 748, 58, 27);
        lin(38, 85, 868, '#bdb4a8');
        txt('Aprovação de layout', 36, 174, 63, '#302a25', 500, 'Georgia');
        txt('Página inicial do estúdio', 40, 227, 30);
        txt('Ajustes revisados', 40, 306, 25, '#615847', 700);
        txt('✓  Título da abertura', 42, 360, 27);
        txt('✓  Navegação no celular', 42, 406, 27);
        lin(40, 488, 866);
        txt('Decisão da equipe', 42, 545, 25);
        box(565, 495, 334, 80, e ? '#d7eae0' : '#eae2d2', 9);
        txt(
          e ? 'Aprovado  ✓' : 'Em revisão',
          593,
          549,
          37,
          e ? '#1e6048' : '#514733',
          650,
        );
        if (e) {
          c.strokeStyle = '#3156a9';
          c.lineWidth = 5;
          c.beginPath();
          c.moveTo(321, 548);
          c.bezierCurveTo(353, 433, 358, 571, 384, 513);
          c.bezierCurveTo(398, 499, 369, 576, 465, 530);
          c.stroke();
        }
      });
  }
  if (id === 'fluxo') {
    [
      [
        'entrada',
        '01   ENTRADA',
        'E-mail recebido',
        '“Preciso da segunda',
        'via da fatura.”',
      ],
      ['regra', '02   REGRA', 'Se contém', '“fatura”', '→ Financeiro'],
      [
        'saida',
        '03   SAÍDA',
        'Tarefa criada',
        'Emitir segunda via',
        'Financeiro',
      ],
      ['espera', '03   SAÍDA', 'Aguardando', 'Nenhuma tarefa', 'na fila'],
    ].forEach(([nome, k, a, b, d]) =>
      prancha(nome, 640, 500, ({ box, txt, lin }) => {
        const inv = nome === 'regra';
        box(0, 0, 640, 500, inv ? '#3158dd' : '#f8f9fd');
        const t = inv ? '#fff' : '#172641';
        txt(k, 30, 68, 30, inv ? '#dbe6ff' : '#455e98', 730);
        lin(30, 95, 580, inv ? '#8ca5fa' : '#bec8dd');
        txt(a, 30, 194, 55, t, 650);
        txt(b, 30, 300, 43, t, 560);
        txt(d, 30, 366, 40, t, 500);
      }),
    );
  }
  if (id === 'loja') {
    for (const e of [0, 1])
      prancha('loja' + e, 610, 565, ({ box, txt, lin }) => {
        box(0, 0, 610, 565, '#f8f6ef');
        txt('Forma / loja', 26, 59, 41, '#202b41', 720);
        lin(27, 83, 551);
        txt('OBJETOS DE USO DIÁRIO', 29, 138, 22, '#647086', 700);
        txt('Garrafa', 25, 231, 78);
        txt('Térmica', 25, 311, 77);
        txt('500 ml  ·  Aço inox', 29, 365, 29);
        lin(27, 396, 552);
        txt('Acabamento', 28, 447, 25);
        box(28, 465, 52, 52, e ? '#b4b9c1' : '#315df4', 26);
        txt(e ? 'Aço natural' : 'Azul cobalto', 96, 505, 34);
      });
  }
  if (id === 'busca') {
    prancha('guia', 580, 690, ({ box, txt, lin }) => {
      box(0, 0, 580, 690, '#fffaf0');
      txt('GUIA DO PORTAL', 36, 64, 28, '#786b52', 680);
      lin(33, 94, 510);
      txt('Anexos', 30, 213, 92, '#293249', 500, 'Georgia');
      txt('Formatos aceitos', 35, 296, 40);
      box(29, 337, 518, 92, '#f8e3a8', 6);
      txt('PDF e PNG.', 45, 402, 49, '#352b17', 680);
      txt('O arquivo precisa estar', 34, 500, 28);
      txt('legível para a equipe.', 34, 547, 28);
      txt('PÁGINA 02', 37, 647, 23, '#776b59', 650);
    });
    for (const e of [0, 1])
      prancha('busca' + e, 800, 470, ({ box, txt, lin }) => {
        box(0, 0, 800, 470, '#263750');
        txt('Busca interna', 27, 63, 42, '#f3f6ff', 600);
        lin(27, 92, 743, '#607191');
        txt('Quais formatos posso enviar?', 30, 168, 43, '#fff', 670);
        box(29, 207, 738, 165, e ? '#e2eaff' : '#364962', 12);
        txt(
          e ? 'PDF e PNG.' : 'Consultar o guia',
          48,
          298,
          54,
          e ? '#263c75' : '#edf3ff',
          650,
        );
        txt(
          e ? 'Fonte · Guia do portal, p. 2' : 'Base de documentos',
          31,
          424,
          27,
          '#ccd9f2',
        );
      });
  }
  return dados;
}
