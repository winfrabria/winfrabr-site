import fs from "node:fs/promises";
import { gzipSync } from "node:zlib";
const root = new URL("../", import.meta.url),
  dist = new URL("dist/", root),
  manifest = JSON.parse(
    await fs.readFile(new URL(".vite/manifest.json", dist), "utf8"),
  );
function coletar(key, out = new Set()) {
  const e = manifest[key];
  if (!e) throw new Error("Entrada ausente: " + key);
  if (out.has(e.file)) return out;
  out.add(e.file);
  for (const css of e.css || []) out.add(css);
  for (const dep of e.imports || []) coletar(dep, out);
  return out;
}
async function medir(files) {
  let js = 0,
    css = 0;
  for (const p of files) {
    const n = gzipSync(await fs.readFile(new URL(p, dist))).length;
    if (p.endsWith(".js")) js += n;
    if (p.endsWith(".css")) css += n;
  }
  return {
    js,
    css,
    jsKiB: Math.round((js / 1024) * 100) / 100,
    cssKiB: Math.round((css / 1024) * 100) / 100,
  };
}
const initial = coletar("otica/volumes/Experiencias.jsx");
coletar("otica/index.html", initial);
const total = coletar("otica/volumes/motor.js", new Set(initial));
const a = await medir(initial),
  b = await medir(total);
const result = {
  initial: a,
  with3D: b,
  threeAdditionalGzipBytes: b.js - a.js,
  withinInitialBudget: a.js <= 90 * 1024 && a.css <= 12 * 1024,
  scope:
    "Entrada, React, estilos e dependências estáticas. O motor 3D é carregado separadamente após a primeira renderização. Não inclui fontes, imagens nem briefing aberto sob demanda.",
};
await fs.writeFile(
  new URL("qa/volumes/pesos.json", root),
  JSON.stringify(result, null, 2),
);
console.log(result);
if (!result.withinInitialBudget) process.exitCode = 1;
