import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { propostas } from "./direcoes.js";
const dir = path.dirname(fileURLToPath(import.meta.url)),
  qa = path.join(dir, "../qa/volumes"),
  out = path.join(dir, "midia");
await fs.mkdir(out, { recursive: true });
// Crops contain only the observed 3D object, from the saved Brave screenshots.
const crops = {
  montagem: [650, 204, 680, 520],
  notebook: [415, 279, 605, 461],
  conexoes: [550, 140, 825, 610],
  desdobrar: [782, 142, 530, 620],
  aplicativo: [770, 165, 530, 595],
  sintonia: [80, 229, 675, 512],
};
const composite = [];
for (let i = 0; i < propostas.length; i++) {
  const d = propostas[i],
    src = path.join(qa, d.id + "-desktop.jpg");
  const buffer = await sharp(src)
    .resize(1280, 800, { fit: "cover", position: "top" })
    .webp({ quality: 87 })
    .toBuffer();
  await fs.writeFile(path.join(out, d.id + "-capa.webp"), buffer);
  const [left, top, width, height] = crops[d.id];
  await sharp(src)
    .extract({ left, top, width, height })
    .resize({ width: 1100, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(path.join(out, d.id + "-poster.webp"));
  composite.push({
    input: await sharp(src)
      .resize(720, 450, { fit: "cover", position: "top" })
      .toBuffer(),
    left: (i % 2) * 740,
    top: Math.floor(i / 2) * 470,
  });
}
await sharp({
  create: { width: 1460, height: 1390, channels: 3, background: "#e8e7e2" },
})
  .composite(composite)
  .jpeg({ quality: 91 })
  .toFile(path.join(qa, "seis-capas-desktop.jpg"));
console.log(
  "Seis miniaturas, seis alternativas estáticas e comparativo atualizados.",
);
