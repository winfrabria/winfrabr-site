import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, preview } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'dist', 'estudio-local');
await build({ root, build: { outDir: output, rollupOptions: { input: path.join(root, 'estudio', 'index.html') } } });
if (!process.argv.includes('--build')) {
  const server = await preview({ root, build: { outDir: output }, preview: { host: '127.0.0.1', port: 4188, strictPort: true } });
  console.log('Prévia local em http://127.0.0.1:4188/estudio/');
  server.printUrls();
}
