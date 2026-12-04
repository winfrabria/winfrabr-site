// Regression check of DOM measurements collected in the browser through CUA.
// Use the hand's alpha channel: its transparent bounding box intentionally
// overlaps the headline, but the visible photograph must never touch the text.
import fs from 'node:fs/promises';
import sharp from 'sharp';

const input = process.argv[2] ?? 'docs/qa/layout-checks.json';
const output = process.argv[3] ?? 'docs/qa/layout-results.json';
const samples = JSON.parse(await fs.readFile(input, 'utf8'));
if (!samples.length) throw new Error('No browser measurements: collect fresh evidence before validating.');
const { data, info } = await sharp('public/assets/hand-1200.webp').ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const intersects = (a, b) => Math.min(a.x + a.width, b.x + b.width) > Math.max(a.x, b.x)
  && Math.min(a.y + a.height, b.y + b.height) > Math.max(a.y, b.y);

const results = samples.map(({ viewport, layout, image, texts, frame, motion }) => {
  const issues = [];
  if (viewport.scrollWidth > viewport.clientWidth) issues.push('Horizontal overflow');
  if (layout) {
    if (Math.abs(layout.pageWidth - viewport.clientWidth) > 1) issues.push('Page constrained inside viewport');
    if (Math.abs(layout.beigeWidth - viewport.clientWidth) > 1) issues.push('Bottom band does not fill viewport');
    if (viewport.width >= 1120 && layout.headerLeft > Math.max(28, viewport.clientWidth * .04) + 1) issues.push('Excessive desktop outer margin');
  }
  for (const { label, rect } of texts) {
    const gap = 8;
    const bounds = { x: rect.x - gap, y: rect.y - gap, width: rect.width + gap * 2, height: rect.height + gap * 2 };
    if (intersects(bounds, frame)) issues.push(`Interface intersects text: ${label}`);
    if (!intersects(bounds, image)) continue;
    const x0 = Math.max(0, Math.floor((bounds.x - image.x) / image.width * info.width));
    const x1 = Math.min(info.width, Math.ceil((bounds.x + bounds.width - image.x) / image.width * info.width));
    const y0 = Math.max(0, Math.floor((bounds.y - image.y) / image.height * info.height));
    const y1 = Math.min(info.height, Math.ceil((bounds.y + bounds.height - image.y) / image.height * info.height));
    let opaquePixels = 0;
    for (let y = y0; y < y1; y++) {
      for (let x = x0; x < x1; x++) {
        if (data[(y * info.width + x) * 4 + 3] > 128) opaquePixels++;
      }
    }
    if (opaquePixels) issues.push(`Photograph within 8px of text (${opaquePixels} source pixels): ${label}`);
  }
  if (motion.scene !== 'none' || motion.hand !== 'none' || motion.frame !== 'none') issues.push('Capture taken before animation settled');
  return { viewport, passed: issues.length === 0, issues };
});
await fs.writeFile(output, JSON.stringify({ measuredAt: new Date().toISOString(), method: 'Browser DOM rectangles + source alpha; minimum text clearance 8 CSS pixels; full viewport width and bounded outer margin when layout data is present', results }, null, 2));
console.log(JSON.stringify(results, null, 2));
if (results.some((r) => !r.passed)) process.exitCode = 1;
