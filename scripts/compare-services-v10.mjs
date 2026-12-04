import sharp from 'sharp';
import fs from 'node:fs/promises';

const dir = 'docs/qa/services-v10';
const source = 'docs/reference/02-servicos-aprovada.png';
const records = [];
for (const [name, region, capture] of [
  ['desktop', { left: 28, top: 60, width: 1216, height: 810 }, '03-servicos-desktop-1216.jpg'],
  ['mobile', { left: 1267, top: 60, width: 380, height: 810 }, '04-servicos-mobile-380.jpg'],
]) {
  const reference = await sharp(source).extract(region).png().toBuffer();
  const metadata = await sharp(`${dir}/${capture}`).metadata();
  // The browser capturer uniformly scales the viewport when a classic
  // scrollbar is present. Normalize by width, never stretch either axis.
  const { data: rendered, info } = await sharp(`${dir}/${capture}`)
    .resize({ width: region.width }).png().toBuffer({ resolveWithObject: true });
  if (Math.abs(info.height - region.height) > 1) throw new Error(`Unexpected capture aspect ratio: ${name}`);
  await sharp({ create: { width: region.width * 2, height: region.height, channels: 3, background: '#fff' } })
    .composite([{ input: reference, left: 0, top: 0 }, { input: rendered, left: region.width, top: 0 }])
    .jpeg({ quality: 94 }).toFile(`${dir}/comparacao-${name}.jpg`);
  await sharp(rendered).toFile(`${dir}/${name}-normalizado.png`);
  await sharp(reference).toFile(`${dir}/${name}-referencia.png`);
  records.push({ name, sourceCrop: region, originalCapture: { width: metadata.width, height: metadata.height }, normalized: { width: info.width, height: info.height }, method: 'Uniform width scaling; source left, implementation right' });
}

for (const [name, region] of [
  ['titulo', { left: 25, top: 140, width: 485, height: 390 }],
  ['primeiro-servico', { left: 515, top: 150, width: 670, height: 185 }],
]) {
  const sides = await Promise.all(['referencia', 'normalizado'].map(suffix => sharp(`${dir}/desktop-${suffix}.png`).extract(region).toBuffer()));
  await sharp({ create: { width: region.width * 2, height: region.height, channels: 3, background: '#fff' } })
    .composite(sides.map((input, index) => ({ input, left: index * region.width, top: 0 })))
    .png().toFile(`${dir}/comparacao-${name}.png`);
}
await fs.writeFile(`${dir}/comparison-normalization.json`, JSON.stringify(records, null, 2));
console.log(JSON.stringify(records, null, 2));
