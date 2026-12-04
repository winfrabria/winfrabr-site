import sharp from 'sharp';

const directory = 'docs/qa/motion-v7';
const pairs = [
  ['desktop', '01-antes.png', '03-desktop.png'],
  ['mobile', '02-celular-antes.png', '08-celular.png'],
];

for (const [name, before, after] of pairs) {
  const a = await sharp(`${directory}/${before}`).metadata();
  const b = await sharp(`${directory}/${after}`).metadata();
  if (a.width !== b.width || a.height !== b.height) throw new Error(`Viewport mismatch: ${name}`);
  await sharp({ create: { width: a.width * 2, height: a.height, channels: 3, background: '#fff' } })
    .composite([{ input: `${directory}/${before}`, left: 0, top: 0 }, { input: `${directory}/${after}`, left: a.width, top: 0 }])
    .jpeg({ quality: 94 }).toFile(`${directory}/comparacao-${name}.jpg`);
  console.log(`${name}: ${a.width} x ${a.height} on each side, no rescaling`);
}

for (const [name, region] of [
  ['tipografia', { left: 50, top: 198, width: 570, height: 280 }],
  ['logo', { left: 50, top: 18, width: 260, height: 65 }],
]) {
  const before = await sharp(`${directory}/01-antes.png`).extract(region).png().toBuffer();
  const after = await sharp(`${directory}/03-desktop.png`).extract(region).png().toBuffer();
  await sharp({ create: { width: region.width * 2, height: region.height, channels: 3, background: '#fff' } })
    .composite([{ input: before, left: 0, top: 0 }, { input: after, left: region.width, top: 0 }])
    .png().toFile(`${directory}/comparacao-${name}.png`);
}
