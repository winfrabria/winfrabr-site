import sharp from 'sharp';

const directory = 'docs/qa/hero-v8';
const comparisons = [
  ['desktop', `${directory}/01-antes.jpg`, `${directory}/12-desktop-final.jpg`],
  ['mobile', 'docs/qa/motion-v7/08-celular.png', `${directory}/10-mobile-390-final.jpg`],
  ['compacto', `${directory}/05-compacto-inicial.jpg`, `${directory}/07-compacto-corrigido.jpg`],
  ['amplo', `${directory}/06-largo-inicial.jpg`, `${directory}/08-largo-corrigido.jpg`],
];

for (const [name, before, after] of comparisons) {
  const a = await sharp(before).metadata();
  const b = await sharp(after).metadata();
  if (a.width !== b.width || a.height !== b.height) throw new Error(`Different capture dimensions: ${name}`);
  await sharp({ create: { width: a.width * 2, height: a.height, channels: 3, background: '#fff' } })
    .composite([{ input: before, left: 0, top: 0 }, { input: after, left: a.width, top: 0 }])
    .jpeg({ quality: 94 }).toFile(`${directory}/comparacao-${name}.jpg`);
  console.log(`${name}: ${a.width} x ${a.height} each side; before left, after right; no rescaling`);
}

for (const [name, region] of [
  ['cabecalho', { left: 50, top: 10, width: 1607, height: 90 }],
  ['titulo', { left: 50, top: 135, width: 570, height: 455 }],
  ['oferta', { left: 1285, top: 195, width: 370, height: 475 }],
]) {
  const before = await sharp(`${directory}/01-antes.jpg`).extract(region).toBuffer();
  const after = await sharp(`${directory}/12-desktop-final.jpg`).extract(region).toBuffer();
  await sharp({ create: { width: region.width * 2, height: region.height, channels: 3, background: '#fff' } })
    .composite([{ input: before, left: 0, top: 0 }, { input: after, left: region.width, top: 0 }])
    .png().toFile(`${directory}/comparacao-${name}.png`);
}
