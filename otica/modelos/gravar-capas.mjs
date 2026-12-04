import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir } from 'node:fs/promises';
import { setTimeout as aguardar } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const pasta = new URL('../qa/capas-produto/', import.meta.url);
await mkdir(pasta, { recursive: true });
const navegador = await chromium.launch({
  executablePath:
    process.env.CHROMIUM_PATH ||
    'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe',
  headless: true,
});
try {
  const pagina = await navegador.newPage({
    viewport: { width: 1290, height: 1050 },
    deviceScaleFactor: 1,
  });
  const url = new URL(process.env.OTICA_URL || 'http://127.0.0.1:4396/otica/');
  url.search = 'capas=todas&motion=off';
  await pagina.goto(url.href, { waitUntil: 'networkidle' });
  await pagina.evaluate(() => document.fonts.ready);
  const grade = pagina.locator('.grade-capas');
  const fps = 12;
  const codificador = spawn(
    process.env.FFMPEG_PATH || 'ffmpeg',
    [
      '-hide_banner',
      '-loglevel',
      'error',
      '-y',
      '-f',
      'image2pipe',
      '-framerate',
      String(fps),
      '-vcodec',
      'mjpeg',
      '-i',
      'pipe:0',
      '-vf',
      'scale=1020:-2:flags=lanczos',
      '-an',
      '-c:v',
      'libwebp_anim',
      '-lossless',
      '0',
      '-q:v',
      '74',
      '-compression_level',
      '4',
      '-loop',
      '0',
      fileURLToPath(new URL('seis-capas-em-movimento.webp', pasta)),
    ],
    { windowsHide: true, stdio: ['pipe', 'ignore', 'inherit'] },
  );
  const fim = once(codificador, 'close');
  try {
    await pagina
      .getByRole('button', { name: 'Animar as seis prévias' })
      .click();
    await grade.scrollIntoViewIfNeeded();
    const inicio = performance.now();
    for (let n = 0; n < fps * 8; n++) {
      await aguardar(
        Math.max(0, inicio + (n * 1000) / fps - performance.now()),
      );
      const quadro = await grade.screenshot({
        type: 'jpeg',
        quality: 90,
        animations: 'allow',
      });
      if (!codificador.stdin.write(quadro))
        await once(codificador.stdin, 'drain');
    }
  } finally {
    codificador.stdin.end();
  }
  if ((await fim)[0] !== 0)
    throw new Error('Não foi possível gravar a galeria.');
} finally {
  await navegador.close();
}
