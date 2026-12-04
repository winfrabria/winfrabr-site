// Texturas das duas interfaces que aparecem nos dispositivos do exemplo.
export async function criarTelas(exemplo) {
  const imagem = new Image();
  imagem.src = exemplo;
  await imagem.decode();
  await document.fonts.ready;
  function tela(w, h) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    return canvas.getContext('2d');
  }
  function bloco(c, x, y, w, h, cor, r = 0) {
    c.fillStyle = cor;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  }
  function texto(c, s, x, y, tam, cor = '#182033', peso = 500) {
    c.font = peso + ' ' + tam + 'px Manrope, Arial, sans-serif';
    c.fillStyle = cor;
    c.fillText(s, x, y);
  }
  function celular(confirmado) {
    const c = tela(450, 930);
    bloco(c, 0, 0, 450, 930, '#f8f6ef');
    bloco(c, 0, 0, 450, 86, '#f8f6ef');
    texto(c, '9:41', 28, 47, 21, '#172135', 750);
    texto(c, '5G', 370, 47, 17, '#172135', 650);
    texto(c, 'pulso.', 26, 127, 46, '#182039', 800);
    texto(c, 'Festival de dança', 233, 123, 21, '#34445e', 620);
    c.save();
    c.beginPath();
    c.rect(0, 153, 450, 493);
    c.clip();
    const h = 500,
      w = (imagem.width / imagem.height) * h;
    c.drawImage(imagem, (450 - w) * 0.79, 153, w, h);
    const escuro = c.createLinearGradient(0, 320, 0, 653);
    escuro.addColorStop(0, '#12174100');
    escuro.addColorStop(1, '#0c123dcc');
    c.fillStyle = escuro;
    c.fillRect(0, 153, 450, 493);
    c.restore();
    texto(c, 'ENCONTRO DE DANÇA', 26, 507, 18, '#fff', 750);
    texto(c, 'Pulso.', 22, 602, 98, '#fff', 700);
    texto(c, '18 NOV', 28, 710, 31, '#203b84', 750);
    texto(c, '19h · Entrada livre', 27, 747, 23, '#414956', 500);
    bloco(c, 25, 783, 400, 72, confirmado ? '#173d34' : '#315df4', 15);
    texto(
      c,
      confirmado ? 'Inscrição confirmada' : 'Inscrever-se',
      45,
      830,
      30,
      '#fff',
      650,
    );
    bloco(c, 160, 902, 130, 7, '#25272d', 4);
    return c.canvas;
  }
  function sistema(confirmado) {
    const c = tela(1280, 800);
    bloco(c, 0, 0, 1280, 800, '#f4f6fb');
    bloco(c, 0, 0, 1280, 76, '#202b49');
    texto(c, 'pulso / produção', 38, 51, 35, '#fff', 700);
    texto(c, 'Área da equipe', 1010, 48, 23, '#edf1ff', 550);
    texto(c, 'FESTIVAL PULSO', 48, 136, 20, '#3955a1', 750);
    texto(c, 'Inscrições', 44, 224, 84, '#172032', 650);
    bloco(c, 983, 112, 245, 118, '#e1e9ff', 16);
    texto(c, confirmado ? '03' : '02', 1005, 176, 60, '#244ac3', 730);
    texto(c, 'confirmadas', 1009, 207, 20, '#294684', 620);
    bloco(c, 45, 270, 1190, 464, '#fff', 16);
    texto(c, 'Lista de participantes', 75, 332, 36, '#20283b', 650);
    bloco(c, 75, 354, 1124, 2, '#dbe0ea');
    texto(c, 'PARTICIPANTE', 79, 396, 17, '#536078', 700);
    texto(c, 'ORIGEM', 665, 396, 17, '#536078', 700);
    texto(c, 'SITUAÇÃO', 956, 396, 17, '#536078', 700);
    const nomes = [
      'Clara Lima',
      'Rui Melo',
      confirmado ? 'Sua inscrição' : 'Próxima inscrição',
    ];
    nomes.forEach((nome, i) => {
      const y = 435 + i * 89;
      if (i === 2)
        bloco(c, 68, y - 16, 1133, 75, confirmado ? '#e7edff' : '#f5f6f8', 10);
      bloco(c, 88, y + 2, 43, 43, i === 2 ? '#d3dffc' : '#e6e9ef', 21);
      texto(
        c,
        i === 0 ? 'CL' : i === 1 ? 'RM' : confirmado ? '✓' : '+',
        96,
        y + 29,
        18,
        '#344980',
        700,
      );
      texto(
        c,
        nome,
        148,
        y + 37,
        31,
        i === 2 && !confirmado ? '#78808d' : '#202b40',
        i === 2 && confirmado ? 720 : 530,
      );
      texto(
        c,
        i < 2 || confirmado ? 'Site do festival' : '—',
        665,
        y + 33,
        23,
        '#515e72',
      );
      if (i < 2 || confirmado) {
        bloco(c, 950, y, 210, 45, '#e0eee8', 22);
        texto(c, 'Confirmada', 971, y + 31, 22, '#305747', 650);
      } else texto(c, 'Aguardando', 966, y + 30, 22, '#6d7684');
    });
    return c.canvas;
  }
  return {
    celular: [celular(false), celular(true)],
    sistema: [sistema(false), sistema(true)],
  };
}
