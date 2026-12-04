import { chromium } from 'playwright-core';
import { createServer } from 'vite';
import sharp from 'sharp';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('../../', import.meta.url));
const destino = new URL('../midia/sala/', import.meta.url);
await mkdir(destino, { recursive: true });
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
  const p = await browser.newPage();
  await p.route('**/maquete-fotografica', (r) =>
    r.fulfill({
      contentType: 'text/html',
      body: '<!doctype html><title>Maquete</title>',
    }),
  );
  await p.goto(
    'http://127.0.0.1:' +
      servidor.httpServer.address().port +
      '/maquete-fotografica',
  );
  await p.evaluate(async () => {
    const { criarMaquete } = await import('/otica/modelos/sala.js');
    window.sala = criarMaquete(document.createElement('canvas'));
  });
  async function quadro(t, w, h) {
    const url = await p.evaluate(
      ([t, w, h]) => window.sala.renderizar(t, w, h),
      [t, w, h],
    );
    return Buffer.from(url.split(',')[1], 'base64');
  }
  for (const [i, nome] of ['palestra', 'oficina'].entries()) {
    const original = await quadro(i, 1728, 1188);
    await Promise.all(
      [1440, 700].map(async (largura) => {
        const foto = await sharp(original)
          .resize({ width: largura })
          .webp({ quality: 89, alphaQuality: 95, effort: 5 })
          .toBuffer();
        await writeFile(new URL(nome + '-' + largura + '.webp', destino), foto);
      }),
    );
    console.log('Fotografada', nome);
  }
  const quadros = 41,
    fps = 25;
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
      '-vf',
      'scale=960:660:flags=lanczos',
      '-c:v',
      'libx264',
      '-preset',
      'medium',
      '-crf',
      '21',
      '-g',
      '5',
      '-bf',
      '0',
      '-pix_fmt',
      'yuv420p',
      '-movflags',
      '+faststart',
      fileURLToPath(new URL('disposicao.mp4', destino)),
    ],
    { windowsHide: true, stdio: ['pipe', 'ignore', 'inherit'] },
  );
  const final = once(ff, 'close');
  try {
    for (let i = 0; i < quadros; i++) {
      const pixels = await quadro(i / (quadros - 1), 1056, 726);
      const rgb = await sharp(pixels)
        .flatten({ background: '#f6f3ec' })
        .png()
        .toBuffer();
      if (!ff.stdin.write(rgb)) await once(ff.stdin, 'drain');
    }
  } finally {
    ff.stdin.end();
  }
  if ((await final)[0] !== 0)
    throw Error('O vídeo da maquete não foi codificado.');
  await writeFile(
    new URL('tempo.json', destino),
    JSON.stringify({ quadros, fps }) + '\n',
  );
} finally {
  await browser.close();
  await servidor.close();
}
