import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = (name) => path.join(root, name);
async function pair(left, right, output, widthLeft, widthRight, height) {
  // The IAB sometimes returns uniformly scaled rasters when a classic
  // scrollbar is present. Normalize both captures to their CSS viewport.
  const [leftImage, rightImage] = await Promise.all([
    sharp(file(left)).resize(widthLeft, height, { fit: 'fill' }).toBuffer(),
    sharp(file(right)).resize(widthRight, height, { fit: 'fill' }).toBuffer(),
  ]);
  await sharp({ create: { width: widthLeft + widthRight + 24, height, channels: 3, background: '#dededb' } })
    .composite([{ input: leftImage, left: 0, top: 0 }, { input: rightImage, left: widthLeft + 24, top: 0 }])
    .jpeg({ quality: 92 }).toFile(file(output));
}
const corrected = process.argv.includes('--corrected');
const desktop = corrected ? 'docs/qa/corrected-1218x833.jpg' : 'docs/qa/desktop-final.jpg';
const mobile = corrected ? 'docs/qa/corrected-360x833.jpg' : 'docs/qa/mobile-final.jpg';
const suffix = corrected ? 'corrected' : 'final';
await pair('docs/reference/desktop.png', desktop, `docs/qa/comparison-desktop-${suffix}.jpg`, 1218, 1218, 833);
await pair('docs/reference/mobile.png', mobile, `docs/qa/comparison-mobile-${suffix}.jpg`, 360, 360, 833);
await pair(desktop, mobile, corrected ? 'docs/qa/primeira-tela-corrigida.jpg' : 'docs/qa/primeira-tela-desktop-mobile.jpg', 1218, 360, 833);
console.log('Comparações finais e apresentação exportadas.');
