import { createRoot } from "react-dom/client";

export async function abrirExploracao(params) {
  const galeria = params.has("capas");
  if (params.get("refino") === "editorial") {
    const Pagina = (await import("./selecionada/Selecionada.jsx")).default;
    createRoot(document.getElementById("root")).render(<Pagina />);
    return;
  }
  if (params.get("capas") === "volumes") {
    const Pagina = (await import("./volumes/Galeria.jsx")).default;
    createRoot(document.getElementById("root")).render(<Pagina />);
    return;
  }
  if (params.has("volume")) {
    const Pagina = (await import("./volumes/Experiencias.jsx")).default;
    createRoot(document.getElementById("root")).render(<Pagina />);
    return;
  }
  if (params.get("capas") === "construcao") {
    const Pagina = (await import("./estudos4/Galeria.jsx")).default;
    createRoot(document.getElementById("root")).render(<Pagina />);
    return;
  }
  if (params.has("criacao")) {
    const pagina = await import("./estudos4/Criacao.jsx");
    await pagina.prepararEstilo();
    createRoot(document.getElementById("root")).render(<pagina.default />);
    return;
  }
  if (params.has("alternativa")) {
    const pagina = await import("./estudos3/Estudos3.jsx");
    await pagina.prepararEstilo();
    createRoot(document.getElementById("root")).render(<pagina.default />);
    return;
  }
  if (params.has("direcao")) {
    const pagina = await import("./estudos2/Estudos2.jsx");
    await pagina.prepararEstilo();
    createRoot(document.getElementById("root")).render(<pagina.default />);
    return;
  }
  if (params.has("estudo")) {
    const pagina = await import("./estudos/Estudos.jsx");
    await pagina.prepararEstilo();
    createRoot(document.getElementById("root")).render(<pagina.default />);
    return;
  }
  if (galeria || params.has("capa") || params.get("versao") === "anterior") {
    const Pagina = galeria
      ? (await import("./estudos/NovaGaleria.jsx")).NovaGaleria
      : (await import("./Site.jsx")).default;
    const InicioAnterior = galeria
      ? undefined
      : (await import("./InicioAnterior.jsx")).default;
    createRoot(document.getElementById("root")).render(
      <Pagina abertura={InicioAnterior} />,
    );
    return;
  }
  // A composição aprovada é a entrada principal. As explorações continuam
  // acessíveis pelos parâmetros acima, sem alterar seus conteúdos.
  const Pagina = (await import("./selecionada/Selecionada.jsx")).default;
  createRoot(document.getElementById("root")).render(
    <Pagina revisao={false} />,
  );
}
