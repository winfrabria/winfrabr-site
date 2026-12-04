import { chromium } from 'playwright-core';
import { createServer } from 'vite';
import sharp from 'sharp';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
const raiz = fileURLToPath(new URL('../../', import.meta.url));
const pasta = new URL('../midia/dispositivos/', import.meta.url);
const servidor = await createServer({
  root: raiz,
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
  const pagina = await browser.newPage();
  await pagina.route('**/fotografia-do-produto', (r) =>
    r.fulfill({
      contentType: 'text/html',
      body: '<!doctype html><style>@font-face{font-family:Manrope;src:url(/public/fonts/manrope-latin-variable.woff2);font-weight:200 800}body{font-family:Manrope}</style><p>WinfraBR</p>',
    }),
  );
  await pagina.goto(
    'http://127.0.0.1:' +
      servidor.httpServer.address().port +
      '/fotografia-do-produto',
  );
  await pagina.evaluate(async () => {
    await document.fonts.ready;
    const { criarDispositivos } = await import(
      '/otica/modelos/dispositivos.js'
    );
    window.tela = document.createElement('canvas');
    window.demo = await criarDispositivos(window.tela, true);
  });
  async function foto(angulo, estado, w, h) {
    const imagem = await pagina.evaluate(
      ([a, e, w, h]) => {
        window.demo.desenhar(a, e, w, h);
        return window.tela.toDataURL('image/png');
      },
      [angulo, estado, w, h],
    );
    return sharp(Buffer.from(imagem.split(',')[1], 'base64')).flatten({
      background: '#f6f3ec',
    });
  }
  for (const e of [false, true])
    for (const [a, n] of [
      [0, 'frente'],
      [-28, 'esquerda'],
      [28, 'direita'],
    ]) {
      const img = await foto(a, e, 1550, 930);
      const nome = (e ? 'inscrito' : 'aberto') + '-' + n;
      await img
        .resize({ width: n === 'frente' ? 1440 : 900 })
        .webp({ quality: 88, effort: 5 })
        .toFile(fileURLToPath(new URL(nome + '.webp', pasta)));
    }
  console.log('Seis vistas do modelo concluídas.');
  if (!process.argv.includes('--somente-fotos')) {
    const fps = 16,
      total = 96;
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
        'medium',
        '-crf',
        '21',
        '-pix_fmt',
        'yuv420p',
        '-movflags',
        '+faststart',
        fileURLToPath(new URL('orbita.mp4', pasta)),
      ],
      { windowsHide: true, stdio: ['pipe', 'ignore', 'inherit'] },
    );
    const fim = once(ff, 'close');
    try {
      for (let k = 0; k < total; k++) {
        const img = await foto(
          10 * Math.sin((2 * Math.PI * k) / total),
          false,
          900,
          540,
        );
        const pixels = await img.png().toBuffer();
        if (!ff.stdin.write(pixels)) await once(ff.stdin, 'drain');
      }
    } finally {
      ff.stdin.end();
    }
    if ((await fim)[0] !== 0) throw Error('Falha ao gravar a órbita.');
    console.log('Órbita pronta.');
  }
} finally {
  await browser.close();
  await servidor.close();
}
