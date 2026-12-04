import sharp from 'sharp';

const directory = 'docs/qa/motion-v6';
const before = `${directory}/01-aprovada-antes.jpg`;
const after = `${directory}/11-desktop-final.jpg`;
const a = await sharp(before).metadata();
const b = await sharp(after).metadata();
if (a.width !== b.width || a.height !== b.height) throw new Error('Compare the same viewport and density.');

await sharp({ create: { width: a.width * 2, height: a.height, channels: 3, background: '#fff' } })
  .composite([{ input: before, left: 0, top: 0 }, { input: after, left: a.width, top: 0 }])
  .jpeg({ quality: 93 }).toFile(`${directory}/comparacao-desktop.jpg`);

for (const [name, region] of [
  ['logo', { left: 50, top: 18, width: 260, height: 65 }],
  ['tipografia', { left: 50, top: 200, width: 560, height: 270 }],
]) {
  const left = await sharp(before).extract(region).png().toBuffer();
  const right = await sharp(after).extract(region).png().toBuffer();
  await sharp({ create: { width: region.width * 2, height: region.height, channels: 3, background: '#fff' } })
    .composite([{ input: left, left: 0, top: 0 }, { input: right, left: region.width, top: 0 }])
    .png().toFile(`${directory}/comparacao-${name}.png`);
}
const mobileBefore = 'docs/qa/brave/07-celular.jpg';
const mobileAfter = `${directory}/07-celular.jpg`;
const m1 = await sharp(mobileBefore).metadata();
const m2 = await sharp(mobileAfter).metadata();
if (m1.width !== m2.width || m1.height !== m2.height) throw new Error('Mobile captures must have the same dimensions.');
await sharp({ create: { width: m1.width * 2, height: m1.height, channels: 3, background: '#fff' } })
  .composite([{ input: mobileBefore, left: 0, top: 0 }, { input: mobileAfter, left: m1.width, top: 0 }])
  .jpeg({ quality: 93 }).toFile(`${directory}/comparacao-mobile.jpg`);
console.log('Saved desktop, mobile, wordmark and typography comparisons.');
