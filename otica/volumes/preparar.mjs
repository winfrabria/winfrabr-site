import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
const dir = path.dirname(fileURLToPath(import.meta.url));
const source = await fs.readFile(
  path.join(dir, "../estudos2/ClientesAprovados.jsx"),
  "utf8",
);
const names = new Set([...source.matchAll(/\bnt-[a-z-]+/g)].map((m) => m[0]));
["nt-logo-onze", "nt-logo-hwn", "nt-logo-mra", "nt-logo-lies"].forEach((s) =>
  names.add(s),
);
const css = postcss.parse(
  await fs.readFile(path.join(dir, "../estudos2/base.css"), "utf8"),
);
function select(nodes) {
  return nodes.flatMap((n) => {
    if (n.type === "rule") {
      const ss = n.selectors.filter((s) => {
        const cc = [...s.matchAll(/\.(nt-[\w-]+)/g)].map((m) => m[1]);
        return (
          cc.length &&
          cc.every((x) => names.has(x)) &&
          !(/\.nt-nova-direcao/.test(s) && /\bh[134]\b/.test(s))
        );
      });
      return ss.length ? [n.clone({ selector: ss.join(",") })] : [];
    }
    if (n.type === "atrule" && n.name.endsWith("keyframes"))
      return n.params === "nt-river" ? [n.clone()] : [];
    if (n.nodes) {
      const children = select(n.nodes);
      return children.length ? [n.clone({ nodes: children })] : [];
    }
    return [];
  });
}
await fs.writeFile(
  path.join(dir, "clientes.css"),
  postcss.root({ nodes: select(css.nodes) }).toString(),
);
await fs.mkdir(path.join(dir, "midia"), { recursive: true });
await fs.mkdir(path.join(dir, "../qa/volumes"), { recursive: true });
