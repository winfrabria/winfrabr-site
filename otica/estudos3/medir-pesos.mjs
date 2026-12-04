import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const manifest = JSON.parse(
  await fs.readFile(path.join(dist, ".vite/manifest.json"), "utf8"),
);
function dependencies(key, seen = new Set(), files = new Set()) {
  if (seen.has(key)) return files;
  seen.add(key);
  const entry = manifest[key];
  if (!entry) throw new Error("Entrada ausente: " + key);
  if (/\.(js|css)$/.test(entry.file)) files.add(entry.file);
  for (const css of entry.css || []) files.add(css);
  for (const dep of entry.imports || []) dependencies(dep, seen, files);
  return files;
}
const totals = [];
for (const id of [
  "vitrine",
  "aprender",
  "fluxo",
  "mobilidade",
  "comando",
  "galeria",
]) {
  const files = dependencies("otica/estudos3/Estudos3.jsx");
  const style = Object.keys(manifest).find(
    (k) => k === `otica/estudos3/estilos/${id}.css`,
  );
  for (const f of dependencies(style)) files.add(f);
  let js = 0,
    css = 0;
  for (const file of files) {
    const bytes = gzipSync(await fs.readFile(path.join(dist, file))).length;
    if (file.endsWith(".js")) js += bytes;
    else css += bytes;
  }
  totals.push({
    id,
    js,
    css,
    referenceJs: 90 * 1024,
    referenceCss: 12 * 1024,
    withinReference: js <= 90 * 1024 && css <= 12 * 1024,
    files: [...files],
  });
}
const result = {
  scope:
    "Gzip dos arquivos efetivamente importados pela rota e suas dependências estáticas. Não inclui fontes, imagens nem briefing aberto sob demanda; não é medição de campo.",
  routes: totals,
};
await fs.writeFile(
  path.join(root, "qa/exploracoes-novas/pesos.json"),
  JSON.stringify(result, null, 2),
);
console.table(
  totals.map(({ id, js, css, withinReference }) => ({
    id,
    jsKiB: (js / 1024).toFixed(2),
    cssKiB: (css / 1024).toFixed(2),
    withinReference,
  })),
);
