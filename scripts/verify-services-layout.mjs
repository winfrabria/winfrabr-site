import fs from 'node:fs/promises';

const dir = 'docs/qa/services-v10';
const samples = JSON.parse(await fs.readFile(`${dir}/services-layout.json`, 'utf8'));
if (!samples.length) throw new Error('Collect browser measurements before checking layout.');
const intersects = (a, b) => Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x) > 1
  && Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y) > 1;
const contains = (outer, inner) => inner.x >= outer.x - 1 && inner.y >= outer.y - 1
  && inner.x + inner.width <= outer.x + outer.width + 1
  && inner.y + inner.height <= outer.y + outer.height + 1;
const results = samples.map(sample => {
  const issues = [];
  if (sample.viewport.scrollWidth > sample.viewport.clientWidth) issues.push('Horizontal overflow');
  if (intersects(sample.copy, sample.list)) issues.push('Intro overlaps services');
  if (intersects(sample.cta, sample.list)) issues.push('Contact overlaps services');
  if (sample.cta.height < 44) issues.push('Contact target smaller than 44px');
  for (const row of sample.rows) {
    if (row.rect.height < 44) issues.push(`${row.name}: small target`);
    // Corner handles intentionally extend 5px on mobile / 6px on desktop.
    // Text and icons must still fit the row, and the document may not overflow.
    if (row.scrollWidth - row.clientWidth > 6) issues.push(`${row.name}: overflow beyond selection handles`);
    for (const [name, item] of Object.entries({ title: row.title, description: row.description, number: row.number, symbol: row.symbol })) {
      if (!contains(row.rect, item)) issues.push(`${row.name}: ${name} outside row`);
    }
    if (intersects(row.title, row.symbol) || intersects(row.title, row.number) || intersects(row.title, row.description)) issues.push(`${row.name}: text overlap`);
  }
  return { viewport: sample.viewport, passed: issues.length === 0, issues };
});
await fs.writeFile(`${dir}/services-layout-results.json`, JSON.stringify({ method: 'Observed browser DOM geometry; content containment, overlap, overflow and target size', results }, null, 2));
console.log(JSON.stringify({ samples: results.length, failures: results.filter(result => !result.passed) }, null, 2));
if (results.some(result => !result.passed)) process.exitCode = 1;
