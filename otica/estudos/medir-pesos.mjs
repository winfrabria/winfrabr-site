import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const assets = path.join(root, "dist/assets");
const names = await fs.readdir(assets);
const find = (prefix, ext) => {
  const file = names.find(
    (name) => name.startsWith(prefix + "-") && name.endsWith("." + ext),
  );
  if (!file) throw new Error(`Bundle ausente: ${prefix}.${ext}`);
  return file;
};
const measure = async (files) => {
  let total = 0;
  for (const file of files)
    total += gzipSync(await fs.readFile(path.join(assets, file))).length;
  return total;
};
const jsFiles = [
  "index",
  "Site",
  "Estudos",
  "IconBase.es",
  "ArrowUpRight.es",
].map((p) => find(p, "js"));
const cssCommon = ["index", "Site", "Estudos"].map((p) => find(p, "css"));
const javascript = await measure(jsFiles);
const routes = [];
for (const id of [
  "editorial",
  "azul",
  "atlas",
  "imersa",
  "oficina",
  "assinada",
]) {
  const cssFiles = [...cssCommon, find(id, "css")];
  const css = await measure(cssFiles);
  routes.push({
    id,
    javascript,
    css,
    jsBudget: 90 * 1024,
    cssBudget: 12 * 1024,
    passed: javascript <= 90 * 1024 && css <= 12 * 1024,
    jsFiles,
    cssFiles,
  });
}
const result = {
  scope:
    "Entradas dos seis estudos, gzip de build. Exclui briefing aberto sob demanda, imagens, fontes e alternativas anteriores. Não é medição de rede ou desempenho de campo.",
  routes,
};
await fs.mkdir(path.join(root, "qa/recomposicao"), { recursive: true });
await fs.writeFile(
  path.join(root, "qa/recomposicao/pesos.json"),
  JSON.stringify(result, null, 2),
);
console.table(
  routes.map(({ id, javascript, css, passed }) => ({
    id,
    javascript,
    css,
    passed,
  })),
);
if (routes.some((r) => !r.passed)) process.exitCode = 1;
