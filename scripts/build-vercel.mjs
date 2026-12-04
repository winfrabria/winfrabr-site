import { cp, mkdir, rename } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";
import react from "@vitejs/plugin-react";

const root = fileURLToPath(new URL("../", import.meta.url));
const outDir = path.join(root, "dist-vercel");

await import("../otica/estudos/separar-estilos.mjs");
await import("../otica/selecionada/preparar.mjs");

await build({
  configFile: false,
  root,
  base: "/",
  publicDir: path.join(root, "public"),
  plugins: [react()],
  build: {
    outDir,
    emptyOutDir: true,
    copyPublicDir: false,
    manifest: true,
    rollupOptions: { input: path.join(root, "otica/publicacao.html") },
  },
});

// O domínio abre a composição final em /, sem depender da rota local /otica/.
await rename(path.join(outDir, "otica/publicacao.html"), path.join(outDir, "index.html"));

const shared = [
  "assets/winfra-logo.webp",
  "assets/clientes/onze-news.webp",
  "assets/clientes/hwn-engenharia.webp",
  "assets/clientes/mra-nelore.webp",
  "assets/clientes/lies-intimates.webp",
  "assets/contact-idea.webp",
  "fonts/manrope-latin-variable.woff2",
  "fonts/OFL-Manrope.txt",
];
for (const asset of shared) {
  const destination = path.join(outDir, asset);
  await mkdir(path.dirname(destination), { recursive: true });
  await cp(path.join(root, "public", asset), destination);
}
for (const license of ["OFL-Bricolage.txt", "OFL-InstrumentSerif.txt"]) {
  await cp(path.join(root, "otica/midia", license), path.join(outDir, "fonts", license));
}
await import("./check-final-budgets.mjs");
