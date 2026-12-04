import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

const assetDir = 'dist/client/assets';
const entries = await readdir(assetDir);
let js = 0;
let css = 0;
for (const file of entries) {
  if (file.endsWith('.js')) js += gzipSync(await readFile(`${assetDir}/${file}`)).length;
  if (file.endsWith('.css')) css += gzipSync(await readFile(`${assetDir}/${file}`)).length;
}
const results = [
  { item: 'JavaScript gzip', bytes: js, budget: 90 * 1024 },
  { item: 'CSS gzip', bytes: css, budget: 12 * 1024 },
  { item: 'Texturas da estação e das soluções 3D', bytes: (await stat('public/assets/studio-atlas.webp')).size, budget: 160 * 1024 },
  { item: 'Gesto humano, imagem inicial', bytes: (await stat('public/assets/ribbon.webp')).size, budget: 32 * 1024 },
  { item: 'Gesto humano, giro sob demanda', bytes: (await stat('public/assets/ribbon-turn.webm')).size, budget: 300 * 1024 },
  { item: 'Ícones de interface', bytes: (await stat('public/assets/interface-icons.svg')).size, budget: 16 * 1024 },
  { item: 'Briefing Fichas (4 assets)', bytes: (await Promise.all(['tray', 'file-card', 'file-card-selected', 'site-thumbnail'].map(async name => (await stat(`public/assets/briefing/${name}.webp`)).size))).reduce((total, size) => total + size, 0), budget: 24 * 1024 },
  { item: 'Fonte variável local', bytes: (await stat('public/fonts/manrope-latin-variable.woff2')).size, budget: 40 * 1024 },
  { item: 'Mão 800px', bytes: (await stat('public/assets/hand-800.webp')).size, budget: 130 * 1024 },
  { item: 'Mão 1200px', bytes: (await stat('public/assets/hand-1200.webp')).size, budget: 220 * 1024 },
  { item: 'Ilustração do processo', bytes: (await stat('public/assets/process-stairs.webp')).size, budget: 80 * 1024 },
  { item: 'Construir juntos', bytes: (await stat('public/assets/about-together.webp')).size, budget: 48 * 1024 },
  { item: 'IDEIA do contato', bytes: (await stat('public/assets/contact-idea.webp')).size, budget: 160 * 1024 },
  { item: 'Teclas do FAQ (3 assets)', bytes: (await Promise.all(['key-base', 'key-ivory', 'key-blue'].map(async name => (await stat(`public/assets/faq/${name}.webp`)).size))).reduce((total, size) => total + size, 0), budget: 150 * 1024 },
  { item: 'Quatro logos de clientes', bytes: (await Promise.all(['onze-news', 'hwn-engenharia', 'mra-nelore', 'lies-intimates'].map(async name => (await stat(`public/assets/clientes/${name}.webp`)).size))).reduce((total, size) => total + size, 0), budget: 64 * 1024 },
];
for (const result of results) result.passed = result.bytes <= result.budget;
console.table(results);
await writeFile('docs/performance-build.json', JSON.stringify({ measuredAt: new Date().toISOString(), mode: 'production asset sizes, not field performance', results }, null, 2));
if (results.some((result) => !result.passed)) process.exitCode = 1;
