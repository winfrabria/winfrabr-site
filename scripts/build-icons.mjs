// Ship only the drawings and weights used in the UI, outside the JS bundle.
import { readFile, writeFile } from 'node:fs/promises';
import { renderToStaticMarkup } from 'react-dom/server';

const source = await readFile(new URL('../src/components/Icons.jsx', import.meta.url), 'utf8');
const pkg = new URL('../node_modules/@phosphor-icons/react/', import.meta.url);
const license = await readFile(new URL('LICENSE', pkg), 'utf8');
const thin = new Set(['CodeBlock', 'DeviceMobile', 'Cpu', 'Stack', 'Compass']);
const symbols = [];
for (const [, name] of source.matchAll(/= icon\('([A-Za-z]+)'\)/g)) {
  const { default: definitions } = await import(new URL('dist/defs/' + name + '.es.js', pkg).href);
  const weights = ['regular'];
  if (thin.has(name)) weights.push('thin');
  if (name === 'Check') weights.push('bold');
  for (const weight of weights) {
    const paths = renderToStaticMarkup(definitions.get(weight));
    symbols.push(`<symbol id="${name}-${weight}" viewBox="0 0 256 256">${paths}</symbol>`);
  }
}
await writeFile(new URL('../public/assets/interface-icons.svg', import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg"><!--\n${license}\n-->\n${symbols.join('\n')}\n</svg>\n`);
