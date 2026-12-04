import Site from "../Site.jsx";
import { RevisaoBarra, NovasSecoes } from "./NovasSecoes.jsx";
import { conceitos } from "./conceitos.js";
const estilos = import.meta.glob(["./estilos/*.css", "!./estilos/comum.css"]);
export function prepararEstilo() {
  const requested = new URLSearchParams(location.search).get("estudo");
  const id = conceitos.some((c) => c.id === requested)
    ? requested
    : "editorial";
  return estilos[`./estilos/${id}.css`]();
}
export default function Estudos() {
  const id = new URLSearchParams(location.search).get("estudo");
  const conceito = conceitos.find((c) => c.id === id) || conceitos[0];
  function Abertura(props) {
    return <NovasSecoes {...props} direcao={conceito.id} />;
  }
  return (
    <div className="nt-proposta">
      <RevisaoBarra direcao={conceito.id} />
      <Site abertura={Abertura} />
    </div>
  );
}
