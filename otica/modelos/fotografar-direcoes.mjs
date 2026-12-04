import { chromium } from 'playwright-core';
import { createServer } from 'vite';
import sharp from 'sharp';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
const todas = ['camadas', 'agenda', 'assinatura', 'fluxo', 'loja', 'busca'];
const pedidas = process.argv.slice(2).filter((v) => todas.includes(v));
const ids = pedidas.length ? pedidas : todas;
const bg = {
  camadas: '#f6f3ec',
  agenda: '#e6eafb',
  assinatura: '#eee9df',
  fluxo: '#172239',
  loja: '#e3eaf1',
  busca: '#ece9e1',
};
const pasta = new URL('../midia/direcoes/', import.meta.url);
const servidor = await createServer({
  root: fileURLToPath(new URL('../../', import.meta.url)),
  configFile: false,
  publicDir: false,
  logLevel: 'error',
  server: { host: '127.0.0.1', port: 0 },
});
await servidor.listen();
const browser = await chromium.launch({
  executablePath:
    process.env.CHROMIUM_PATH ||
    'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe',
  headless: true,
  args: [
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
    '--disable-background-timer-throttling',
  ],
});
try {
  for (const id of ids) {
    const p = await browser.newPage();
    await p.route('**/render-direcao', (r) =>
      r.fulfill({
        contentType: 'text/html',
        body: '<!doctype html><style>@font-face{font-family:Manrope;src:url(/public/fonts/manrope-latin-variable.woff2);font-weight:200 800}body{font-family:Manrope}</style><p>WinfraBR</p>',
      }),
    );
    await p.goto(
      'http://127.0.0.1:' +
        servidor.httpServer.address().port +
        '/render-direcao',
    );
    await p.evaluate(async (id) => {
      await document.fonts.ready;
      const { criarCenario } = await import('/otica/modelos/direcoes-3d.js');
      window.tela = document.createElement('canvas');
      window.cena = await criarCenario(window.tela, id, true);
    }, id);
    async function foto(a, e, w, h) {
      const url = await p.evaluate(
        ([a, e, w, h]) => {
          window.cena.desenhar(a, e, w, h);
          return window.tela.toDataURL();
        },
        [a, e, w, h],
      );
      return sharp(Buffer.from(url.split(',')[1], 'base64')).flatten({
        background: bg[id],
      });
    }
    for (const e of [0, 1])
      for (const [a, n] of [
        [0, 'frente'],
        [-28, 'esquerda'],
        [28, 'direita'],
      ]) {
        const img = await foto(a, e, 1260, 756);
        await img
          .resize({ width: n === 'frente' ? 1150 : 740 })
          .webp({ quality: 86, effort: 4 })
          .toFile(
            fileURLToPath(new URL(id + '-' + e + '-' + n + '.webp', pasta)),
          );
      }
    if (!process.argv.includes('--somente-fotos')) {
      const fps = 14,
        total = 56;
      const ff = spawn(
        process.env.FFMPEG_PATH || 'ffmpeg',
        [
          '-y',
          '-loglevel',
          'error',
          '-f',
          'image2pipe',
          '-framerate',
          String(fps),
          '-vcodec',
          'png',
          '-i',
          'pipe:0',
          '-an',
          '-c:v',
          'libx264',
          '-preset',
          'fast',
          '-crf',
          '22',
          '-pix_fmt',
          'yuv420p',
          '-movflags',
          '+faststart',
          fileURLToPath(new URL(id + '.mp4', pasta)),
        ],
        { windowsHide: true, stdio: ['pipe', 'ignore', 'inherit'] },
      );
      const fim = once(ff, 'close');
      try {
        for (let i = 0; i < total; i++) {
          const img = await foto(
            13 * Math.sin((2 * Math.PI * i) / total),
            0,
            740,
            444,
          );
          const png = await img.png().toBuffer();
          if (!ff.stdin.write(png)) await once(ff.stdin, 'drain');
        }
      } finally {
        ff.stdin.end();
      }
      if ((await fim)[0] !== 0) throw Error('Falhou o filme de ' + id);
    }
    console.log(id + ' concluída');
    await p.close();
  }
} finally {
  await browser.close();
  await servidor.close();
}
