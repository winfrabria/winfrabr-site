import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";
const dir = path.dirname(fileURLToPath(import.meta.url));
const qa = path.join(dir, "../qa/criacao");
const ids = ["ponto", "dobras", "compor", "adaptar", "abrir", "juntos"];
for (const device of ["desktop", "mobile"])
  for (const section of ["capa", "solucoes"]) {
    const w = device === "desktop" ? 720 : 390,
      h = device === "desktop" ? 480 : 844,
      cols = device === "desktop" ? 2 : 3;
    const layers = [];
    for (const [i, id] of ids.entries()) {
      const file = path.join(qa, `${id}-${section}-${device}.jpg`);
      layers.push({
        input: await sharp(file)
          .resize(w, h, { fit: "contain", background: "#f6f3ec" })
          .toBuffer(),
        left: (i % cols) * w,
        top: Math.floor(i / cols) * h,
      });
      if (device === "desktop")
        await sharp(file)
          .resize(1120, 747, { fit: "contain", background: "#f6f3ec" })
          .webp({ quality: 88 })
          .toFile(path.join(dir, "midia", `${id}-${section}-preview.webp`));
    }
    await sharp({
      create: {
        width: w * cols,
        height: h * Math.ceil(6 / cols),
        channels: 3,
        background: "#f6f3ec",
      },
    })
      .composite(layers)
      .jpeg({ quality: 90 })
      .toFile(path.join(qa, `${section}-${device}-comparacao.jpg`));
  }
console.log("12 miniaturas e 4 comparações a partir das capturas do Brave.");
