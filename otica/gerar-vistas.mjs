import { chromium } from 'playwright-core';
import { createServer } from 'vite';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const folder = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(folder);
const app = await createServer({
  root,
  configFile: false,
  publicDir: path.join(root, 'public'),
  logLevel: 'error',
  server: { host: '127.0.0.1', port: 4499, strictPort: false },
});
await app.listen();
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
  const page = await browser.newPage();
  page.on('pageerror', console.error);
  await page.route('**/__vistas', (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: '<!doctype html><title>Renderização das peças</title>',
    })
  );
  await page.goto('http://127.0.0.1:' + app.httpServer.address().port + '/__vistas');
  const variations = {
    capa: 2,
    produto: 4,
    clientes: 4,
    metodo: 4,
    estudio: 3,
    perguntas: 5,
    contato: 2,
    briefing: 4,
  };
  const dest = path.join(folder, 'vistas');
  await mkdir(dest, { recursive: true });
  for (const [kind, states] of Object.entries(variations))
    for (const i of kind === 'capa'
      ? [0, 0.25, 0.5, 0.75, 1]
      : Array.from({ length: states }, (_, v) => v)) {
      if (process.argv.length > 2 && !process.argv.slice(2).includes(kind)) continue;
      const angles = kind === 'capa' && Number.isInteger(i) ? [-2, -1, 0, 1, 2] : [0];
      for (const angle of angles) {
        const data = await page.evaluate(
          async ({ kind, i, angle }) => {
            const { still } = await import('/otica/atelier.js');
            const size = kind === 'capa' ? 1040 : 720;
            const canvas = await still(kind, i, size, size, angle * 0.6);
            return canvas.toDataURL('image/webp', 0.89).split(',')[1];
          },
          { kind, i, angle }
        );
        await writeFile(
          path.join(dest, kind + '-' + i + (angle ? '-r' + angle : '') + '.webp'),
          Buffer.from(data, 'base64')
        );
      }
      console.log(kind, i);
    }
} finally {
  await browser.close();
  await app.close();
}
