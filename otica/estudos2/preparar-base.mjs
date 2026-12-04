import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
const dir = path.dirname(fileURLToPath(import.meta.url));
const source = postcss.parse(
  await fs.readFile(path.join(dir, "../estudos/novas-secoes.css"), "utf8"),
);
const used =
  /\.nt-(?:nova-direcao|kicker|tela|browser|site|software|side|user|avatar|project|delivery|mini|activity|phone|app|ticket|auto|flow|node|client|logo|demo)/;
const other =
  /\.nt-(?:hero|palco|object|camera|servicos|service|panel|proposta|reviewbar|client-index|client-fan|client-collection|client-logos|clientes-(?:editorial|atlas|imersa|oficina|assinada))/;
function pick(nodes) {
  return nodes.flatMap((n) => {
    if (n.type === "rule") {
      const s = n.selectors.filter((s) => used.test(s) && !other.test(s));
      return s.length ? [n.clone({ selector: s.join(",") })] : [];
    }
    if (n.type === "atrule" && n.name.endsWith("keyframes"))
      return ["nt-river", "nt-message"].includes(n.params) ? [n.clone()] : [];
    if (n.nodes) {
      const children = pick(n.nodes);
      return children.length ? [n.clone({ nodes: children })] : [];
    }
    return [];
  });
}
await fs.writeFile(
  path.join(dir, "base.css"),
  postcss.root({ nodes: pick(source.nodes) }).toString(),
);

const variants = {
  revelar: ["reveal", "wire"],
  dupla: ["duo", "laptop", "keyboard", "trackpad", "connected"],
  conversa: ["conversation", "bubble", "typing"],
  modulos: ["module", "accordion"],
  arquivo: ["folder", "reel"],
  cubo: ["cube", "face"],
};
const rules = postcss.parse(
  await fs.readFile(path.join(dir, "colecao.css"), "utf8"),
);
const owner = (selector) =>
  Object.entries(variants).find(
    ([id, extras]) =>
      new RegExp(`\\.nv-(?:services-|scene-)?${id}\\b`).test(selector) ||
      extras.some((prefix) => selector.includes(".nv-" + prefix)),
  )?.[0] || "comum";
function split(nodes, target) {
  return nodes.flatMap((node) => {
    if (node.type === "rule") {
      const selectors = node.selectors.filter((s) => owner(s) === target);
      return selectors.length
        ? [node.clone({ selector: selectors.join(",") })]
        : [];
    }
    if (node.type === "atrule" && node.name.endsWith("keyframes"))
      return target === "comum" ? [node.clone()] : [];
    if (node.nodes) {
      const children = split(node.nodes, target);
      return children.length ? [node.clone({ nodes: children })] : [];
    }
    return [];
  });
}
await fs.mkdir(path.join(dir, "estilos"), { recursive: true });
for (const id of ["comum", ...Object.keys(variants)])
  await fs.writeFile(
    path.join(dir, "estilos", id + ".css"),
    postcss.root({ nodes: split(rules.nodes, id) }).toString(),
  );
