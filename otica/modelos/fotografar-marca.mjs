import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { prepararEstudio } from './oficina-grafica.js';
const ler = async (nome) => readFile(new URL(nome, import.meta.url));
const diretoria = new URL('../midia/marca/', import.meta.url);
await mkdir(diretoria, { recursive: true });
const shader = String(await ler('marca-estudio.frag')),
  campos = JSON.parse(await ler('campo-marca.json'));
const teste = process.argv.includes('--prova');
const navegador = await chromium.launch({
  executablePath:
    process.env.CHROMIUM_PATH ||
    'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe',
  args: ['--use-angle=swiftshader'],
});
try {
  const pagina = await navegador.newPage();
  await pagina.setContent('<canvas></canvas>');
  await pagina.addScriptTag({
    content: 'window.preparar=' + prepararEstudio.toString(),
  });
  await pagina.evaluate(
    async ({ mapa, campos, shader }) => {
      const img = new Image();
      img.src = mapa;
      await img.decode();
      window.c = document.querySelector('canvas');
      window.est = window.preparar(c, img, campos, shader, true);
      if (!window.est) throw Error('WebGL indisponível na renderização');
    },
    {
      mapa:
        'data:image/png;base64,' +
        (await ler('campo-marca.png')).toString('base64'),
      campos,
      shader,
    },
  );
  async function foto(w, h, yaw, cartoes = false, superamostra = 1.4) {
    const url = await pagina.evaluate(
      ({ w, h, yaw, cartoes, k }) => {
        c.width = Math.round(w * k);
        c.height = Math.round(h * k);
        est.desenhar(yaw, Math.sin(yaw * 1.8), cartoes);
        return c.toDataURL('image/png');
      },
      { w, h, yaw, cartoes, k: superamostra },
    );
    return sharp(Buffer.from(url.split(',')[1], 'base64')).resize(w, h);
  }
  const imagem = async (nome, s, q) => {
    const b = await s
      .webp({ quality: q, alphaQuality: 97, effort: 4 })
      .toBuffer();
    await writeFile(new URL(nome, diretoria), b);
    console.log(nome, b.length);
  };
  await imagem('assinatura.webp', await foto(1440, 576, -0.43), 90);
  await imagem('papelaria.webp', await foto(1024, 600, 0, true), 88);
  if (!teste) {
    const total = 73,
      fps = 24,
      min = -0.78,
      max = 0.41;
    const enc = spawn(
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
        '-i',
        'pipe:0',
        '-an',
        '-c:v',
        'libx264',
        '-preset',
        'slow',
        '-crf',
        '21',
        '-pix_fmt',
        'yuv420p',
        '-g',
        '9',
        '-bf',
        '0',
        '-movflags',
        '+faststart',
        fileURLToPath(new URL('giro.mp4', diretoria)),
      ],
      { stdio: ['pipe', 'ignore', 'inherit'], windowsHide: true },
    );
    const terminou = once(enc, 'close');
    try {
      for (let i = 0; i < total; i++) {
        const yaw = min + ((max - min) * i) / (total - 1);
        const frame = await (await foto(1280, 512, yaw, false, 1.42))
          .flatten({ background: '#ffffff' })
          .png()
          .toBuffer();
        if (!enc.stdin.write(frame)) await once(enc.stdin, 'drain');
      }
    } finally {
      enc.stdin.end();
    }
    const [codigo] = await terminou;
    if (codigo !== 0) throw Error('Falha ao codificar os ângulos');
    await writeFile(
      new URL('giro.json', diretoria),
      JSON.stringify({ total, fps, min, max }) + '\n',
    );
  }
} finally {
  await navegador.close();
}
