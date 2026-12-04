import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
const dir = path.dirname(fileURLToPath(import.meta.url));
const source = postcss.parse(
  await fs.readFile(path.join(dir, "../estudos/novas-secoes.css"), "utf8"),
);
const clientClasses=new Set(['nt-nova-direcao','nt-kicker','nt-clientes','nt-clientes-azul','nt-client-heading','nt-logo','nt-logo-hwn','nt-logo-mra','nt-logo-onze','nt-logo-lies','nt-client-cell','nt-client-river','nt-client-river-track','nt-logo-set']);
function clients(nodes) {
  return nodes.flatMap((n) => {
    if (n.type === "rule") {
      const ss = n.selectors.filter(s => {
        const classes=[...s.matchAll(/\.(nt-[\w-]+)/g)].map(m=>m[1]);
        return classes.length && classes.every(c=>clientClasses.has(c)) && !/\bh[134]\b/.test(s);
      });
      return ss.length ? [n.clone({ selector: ss.join(",") })] : [];
    }
    if (n.type === "atrule" && n.name.endsWith("keyframes"))
      return n.params === "nt-river" ? [n.clone()] : [];
    if (n.nodes) {
      const children = clients(n.nodes);
      return children.length ? [n.clone({ nodes: children })] : [];
    }
    return [];
  });
}
await fs.writeFile(
  path.join(dir, "clientes.css"),
  postcss.root({ nodes: clients(source.nodes) }).toString(),
);
const variants = {
  vitrine: [
    "shop-scene",
    "shop-plane",
    "shop-shadow",
    "finish",
    "plane-edge",
    "side-note",
    "product-grid",
    "grid-title",
  ],
  aprender: ["learn-", "course-"],
  fluxo: ["flow-"],
  mobilidade: ["mobile-", "phone", "map-ticket"],
  comando: ["command", "search"],
  galeria: ["carousel", "slide-"],
};
const sheet = postcss.parse(
  await fs.readFile(path.join(dir, "exploracoes.css"), "utf8"),
);
function owner(s) {
  if(s.includes(".ep-is-phone")) return "mobilidade";
  return (
    Object.entries(variants).find(
      ([id, p]) =>
        new RegExp(`\\.en-(?:hero-|services-)${id}\\b`).test(s) ||
        p.some((x) => s.includes(".en-" + x)),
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
await fs.mkdir(path.join(dir, "../qa/exploracoes-novas"), { recursive: true });
for (const id of ["comum", ...Object.keys(variants)])
  await fs.writeFile(
    path.join(dir, "estilos", id + ".css"),
    postcss.root({ nodes: select(sheet.nodes, id) }).toString(),
  );
