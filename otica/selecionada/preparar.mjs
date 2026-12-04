import fs from "node:fs/promises";
import postcss from "postcss";

// Preserve the selected hero and approved clients without loading unused concepts.
const source = (
  await Promise.all(
    ["editorial", "azul"].map((id) =>
      fs.readFile(
        new URL("../estudos/estilos/" + id + ".css", import.meta.url),
        "utf8",
      ),
    ),
  )
).join("\n");
const used =
  /\.nt-(?:hero-editorial|palco-editorial|clientes-azul|client-river|logo-set)\b/;
function keep(nodes) {
  return nodes.flatMap((node) => {
    if (node.type === "rule") {
      const selectors = node.selectors.filter((s) => used.test(s));
      return selectors.length
        ? [node.clone({ selector: selectors.join(",") })]
        : [];
    }
    if (node.type === "atrule" && node.name.endsWith("keyframes"))
      return node.params === "nt-river" ? [node.clone()] : [];
    if (node.nodes) {
      const children = keep(node.nodes);
      return children.length ? [node.clone({ nodes: children })] : [];
    }
    return [];
  });
}
await fs.writeFile(
  new URL("./preservados.css", import.meta.url),
  postcss.root({ nodes: keep(postcss.parse(source).nodes) }).toString(),
);
