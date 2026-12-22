import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const raiz = fileURLToPath(new URL("./", import.meta.url));

// Na Vercel, a imagem de compartilhamento ganha o endereço completo do site,
// porque WhatsApp e redes sociais não leem caminhos relativos. Usa o endereço
// .vercel.app, que já responde; troque para www.winfrabr.com.br quando o DNS estiver válido.
const dominio = process.env.SITE_DOMINIO || (process.env.VERCEL ? "winfrabr-site.vercel.app" : "");
const enderecoCompleto = {
  name: "endereco-completo",
  apply: "build",
  enforce: "post",
  generateBundle(_, pacote) {
    const pagina = pacote["index.html"];
    if (!dominio || !pagina) return;
    pagina.source = String(pagina.source)
      .replace(/(property="og:image" content=")\//, `$1https://${dominio}/`)
      .replace('<meta property="og:type"', `<meta property="og:url" content="https://${dominio}/" />\n    <meta property="og:type"`);
  },
};

// Protótipo isolado: porta própria e saída própria, sem tocar em otica/ ou dist-vercel/.
export default defineConfig({
  root: raiz,
  publicDir: fileURLToPath(new URL("../public", import.meta.url)),
  plugins: [react(), enderecoCompleto],
  build: { outDir: "dist", emptyOutDir: true, copyPublicDir: true },
  server: { host: "127.0.0.1", port: 4398, strictPort: true, fs: { allow: [".."] } },
  preview: { host: "127.0.0.1", port: 4398, strictPort: true },
});
