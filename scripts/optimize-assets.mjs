import sharp from 'sharp';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

await mkdir('public/assets', { recursive: true });
const outputs = [];
for (const width of [480, 800, 1200]) {
  const file = `public/assets/hand-${width}.webp`;
  const info = await sharp('docs/assets/hand-source.png')
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 83, alphaQuality: 100, effort: 6 })
    .toFile(file);
  outputs.push({ file, bytes: info.size, width: info.width, height: info.height });
}
const annotation = await sharp('docs/assets/annotation-source.png').trim().resize({ width: 240 }).webp({ lossless: true }).toFile('public/assets/annotation.webp');
outputs.push({ file: 'public/assets/annotation.webp', bytes: annotation.size, width: annotation.width, height: annotation.height });
await writeFile('docs/assets-sizes.json', JSON.stringify(outputs, null, 2));
console.log(outputs);

// Only normalizes/crops the design board for QA; never serves this raster as UI.
await sharp('docs/reference/01-abertura-aprovada.png').extract({ left: 34, top: 53, width: 1218, height: 833 }).toFile('docs/reference/desktop.png');
await sharp('docs/reference/01-abertura-aprovada.png').extract({ left: 1280, top: 53, width: 360, height: 833 }).toFile('docs/reference/mobile.png');

for (const doc of ['docs/assets-hand.md', 'docs/assets-annotation.md']) {
  let content = await readFile(doc, 'utf8');
  content = content.replaceAll('public/assets/hand-source.png', 'docs/assets/hand-source.png').replaceAll('public/assets/annotation-source.png', 'docs/assets/annotation-source.png');
  await writeFile(doc, content);
}
