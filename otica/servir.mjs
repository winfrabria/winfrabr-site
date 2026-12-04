import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { build, preview, createServer } from 'vite';
import react from '@vitejs/plugin-react';
import { cp, mkdir } from 'node:fs/promises';
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(here);
const outDir = path.join(here, 'dist');
await import('./estudos/separar-estilos.mjs');
await import('./estudos2/preparar-base.mjs');
await import('./estudos3/preparar-estilos.mjs');
await import('./estudos4/preparar.mjs');
await import('./volumes/preparar.mjs');
await import('./selecionada/preparar.mjs');
const address = { host: '127.0.0.1', port: 4396, strictPort: true };
const options = {
  configFile: false,
  root,
  publicDir: path.join(root, 'public'),
  plugins: [react()],
  build: {
    manifest: true,
    outDir,
    copyPublicDir: false,
    emptyOutDir: true,
    rollupOptions: { input: path.join(here, 'index.html') },
  },
};
if (process.argv.includes('--dev')) {
  const app = await createServer({
    ...options,
    publicDir: path.join(root, 'public'),
    server: address,
  });
  await app.listen();
  app.printUrls();
} else {
  await build(options);
  const shared = [
    'assets/winfra-logo.webp',
    'assets/clientes',
    'assets/contact-idea.webp',
    'fonts/manrope-latin-variable.woff2',
    'fonts/OFL-Manrope.txt',
  ];
  for (const asset of shared) {
    await mkdir(path.dirname(path.join(outDir, asset)), { recursive: true });
    await cp(path.join(root, 'public', asset), path.join(outDir, asset), {
      recursive: true,
    });
  }
  for (const license of ['OFL-Bricolage.txt', 'OFL-InstrumentSerif.txt']) {
    await cp(
      path.join(here, 'midia', license),
      path.join(outDir, 'fonts', license),
    );
  }
  if (!process.argv.includes('--build')) {
    const app = await preview({ ...options, preview: address });
    app.printUrls();
    console.log('http://127.0.0.1:4396/otica/');
  }
}
