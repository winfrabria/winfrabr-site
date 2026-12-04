import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
const dir = path.dirname(fileURLToPath(import.meta.url));
const ids = ["editorial", "azul", "atlas", "imersa", "oficina", "assinada"];
const modes = ["portas", "selecao", "atlas", "cinema", "pedidos", "indice"];
const extras = {
  azul: ["cursor-", "selection", "client-river", "logo-set"],
  atlas: ["atlas-", "client-index"],
  imersa: ["immersive-"],
  oficina: ["workshop-", "client-fan", "client-collection"],
  assinada: ["type-", "signed-"],
};
const output = path.join(dir, "estilos");
await fs.mkdir(output, { recursive: true });
const source = postcss.parse(
  await fs.readFile(path.join(dir, "novas-secoes.css"), "utf8"),
);
function owner(selector) {
  return ids.find(
    (id, i) =>
      new RegExp(
        `\\.nt-(?:hero|palco|clientes)-${id}\\b|\\.nt-servicos-${modes[i]}\\b`,
      ).test(selector) ||
      (extras[id] || []).some((prefix) => selector.includes(".nt-" + prefix)),
  );
}
function select(nodes, target) {
  const result = [];
  for (const node of nodes) {
    if (node.type === "comment") continue;
    if (node.type === "rule") {
      const selectors = node.selectors.filter(
        (selector) =>
          !selector.includes(".nt-signed-title") &&
          !selector.includes(".nt-signed-right") &&
          !selector.includes(".nt-palco-assinada") &&
          (owner(selector) || "comum") === target,
      );
      if (selectors.length)
        result.push(node.clone({ selector: selectors.join(",") }));
    } else if (node.type === "atrule" && node.name.endsWith("keyframes")) {
      const specific =
        {
          "nt-cursor-gesture": "azul",
          "nt-river": "azul",
          "nt-type-perspective": "assinada",
        }[node.params] || "comum";
      if (specific === target) result.push(node.clone());
    } else if (node.nodes) {
      const children = select(node.nodes, target);
      if (children.length) result.push(node.clone({ nodes: children }));
    } else if (target === "comum") result.push(node.clone());
  }
  return result;
}
for (const id of ["comum", ...ids])
  await fs.writeFile(
    path.join(output, id + ".css"),
    postcss.root({ nodes: select(source.nodes, id) }).toString(),
  );
// A abertura anterior continua disponível, mas seu CSS só acompanha essa rota.
const editorial = postcss.parse(
  await fs.readFile(path.join(dir, "../editorial.css"), "utf8"),
);
function editorialRules(nodes, inicio) {
  return nodes.flatMap((node) => {
    if (node.type === "rule") {
      const selectors = node.selectors.filter(
        (s) => s.includes(".entrada-") === inicio,
      );
      return selectors.length
        ? [node.clone({ selector: selectors.join(",") })]
        : [];
    }
    if (node.nodes) {
      const children = editorialRules(node.nodes, inicio);
      return children.length ? [node.clone({ nodes: children })] : [];
    }
    return inicio ? [] : [node.clone()];
  });
}
for (const inicio of [false, true])
  await fs.writeFile(
    path.join(dir, `../editorial-${inicio ? "inicio" : "comum"}.css`),
    postcss.root({ nodes: editorialRules(editorial.nodes, inicio) }).toString(),
  );
