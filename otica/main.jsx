import { createRoot } from "react-dom/client";
import "./site.css";
import "./identidade.css";

const params = new URLSearchParams(location.search);
async function abrir() {
  const estudo = ["refino", "capas", "volume", "criacao", "alternativa", "direcao", "estudo", "capa"]
    .some((key) => params.has(key)) || params.get("versao") === "anterior";
  if (estudo) {
    const { abrirExploracao } = await import("./exploracoes.jsx");
    return abrirExploracao(params);
  }
  const Pagina = (await import("./selecionada/Selecionada.jsx")).default;
  createRoot(document.getElementById("root")).render(<Pagina revisao={false} />);
}
abrir();
