import { readFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";

const output = new URL("../dist-vercel/", import.meta.url);
const manifest = JSON.parse(await readFile(new URL(".vite/manifest.json", output), "utf8"));
const entry = Object.entries(manifest).find(([, chunk]) => chunk.isEntry)?.[0];
if (!entry) throw new Error("Entrada da composição final ausente no manifesto.");
const visited = new Set();
const files = new Set();
function visit(key) {
  if (visited.has(key)) return;
  visited.add(key);
  const chunk = manifest[key];
  files.add(chunk.file);
  for (const file of chunk.css || []) files.add(file);
  for (const dependency of chunk.imports || []) visit(dependency);
}
visit(entry);
const bytes = { js: 0, css: 0 };
for (const file of files) {
  const type = file.endsWith(".js") ? "js" : file.endsWith(".css") ? "css" : null;
  if (type) bytes[type] += gzipSync(await readFile(new URL(file, output))).length;
}
const budgets = { js: 90 * 1024, css: 12 * 1024 };
console.table(Object.keys(bytes).map((type) => ({
  recurso: type,
  gzipBytes: bytes[type],
  limiteBytes: budgets[type],
  passou: bytes[type] <= budgets[type],
})));
if (Object.keys(bytes).some((type) => bytes[type] > budgets[type])) {
  throw new Error("O carregamento inicial ultrapassou o orçamento do projeto.");
}
