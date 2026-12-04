import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
const dir = path.dirname(fileURLToPath(import.meta.url));
const usedSources = (
  await Promise.all(
    ["../estudos/Telas.jsx", "../estudos2/ClientesAprovados.jsx"].map((p) =>
      fs.readFile(path.join(dir, p), "utf8"),
    ),
  )
).join("\n");
const usedClasses = new Set(
  [...usedSources.matchAll(/\bnt-[a-z-]+/g)].map((m) => m[0]),
);
for (const c of ["nt-logo-onze", "nt-logo-hwn", "nt-logo-mra", "nt-logo-lies"])
  usedClasses.add(c);
const previous = postcss.parse(
  await fs.readFile(path.join(dir, "../estudos2/base.css"), "utf8"),
);
function base(nodes) {
  return nodes.flatMap((n) => {
    if (n.type === "rule") {
      const ss = n.selectors.filter((s) => {
        const cc = [...s.matchAll(/\.(nt-[\w-]+)/g)].map((m) => m[1]);
        return (
          cc.length &&
          cc.every((c) => usedClasses.has(c)) &&
          !(/\.nt-nova-direcao/.test(s) && /\bh[134]\b/.test(s))
        );
      });
      return ss.length ? [n.clone({ selector: ss.join(",") })] : [];
    }
    if (n.type === "atrule" && n.name.endsWith("keyframes"))
      return ["nt-river", "nt-message"].includes(n.params) ? [n.clone()] : [];
    if (n.nodes) {
      const c = base(n.nodes);
      return c.length ? [n.clone({ nodes: c })] : [];
    }
    return [];
  });
}
await fs.writeFile(
  path.join(dir, "base.css"),
  postcss.root({ nodes: base(previous.nodes) }).toString(),
);
const source = postcss.parse(
  await fs.readFile(path.join(dir, "criacao.css"), "utf8"),
);
const variants = {
  ponto: ["point"],
  dobras: ["fold", "note-line", "mini-layout"],
  compor: ["compose", "drawing"],
  adaptar: ["adapt"],
  abrir: ["book"],
  juntos: ["together", "pointer-us", "pointer-you", "tag-you", "tag-us"],
};
function owner(s) {
  return (
    Object.entries(variants).find(
      ([id, p]) =>
        new RegExp(`\\.cr-(?:hero-|scene-|services-)${id}\\b`).test(s) ||
        p.some((x) => s.includes(".cr-" + x)),
    )?.[0] || "comum"
  );
}
function select(nodes, target) {
  return nodes.flatMap((n) => {
    if (n.type === "rule") {
      const ss = n.selectors.filter((s) => owner(s) === target);
      return ss.length ? [n.clone({ selector: ss.join(",") })] : [];
    }
    if (n.type === "atrule" && n.name.endsWith("keyframes"))
      return target === "comum" ? [n.clone()] : [];
    if (n.nodes) {
      const children = select(n.nodes, target);
      return children.length ? [n.clone({ nodes: children })] : [];
    }
    return [];
  });
}
await fs.mkdir(path.join(dir, "estilos"), { recursive: true });
await fs.mkdir(path.join(dir, "midia"), { recursive: true });
await fs.mkdir(path.join(dir, "../qa/criacao"), { recursive: true });
for (const id of ["comum", ...Object.keys(variants)])
  await fs.writeFile(
    path.join(dir, "estilos", id + ".css"),
    postcss
      .root({
        nodes:
          id === "comum"
            ? select(source.nodes, "comum")
            : [
                ...base(previous.nodes),
                ...select(source.nodes, "comum"),
                ...select(source.nodes, id),
              ],
      })
      .toString(),
  );
