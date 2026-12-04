import { Mark } from "../interface.jsx";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { propostas, urlProposta } from "./direcoes.js";
import "./galeria.css";
const previews = import.meta.glob("./midia/*-capa.webp", {
  eager: true,
  query: "?url",
  import: "default",
});
export default function Galeria() {
  return (
    <div className="vg-page">
      <header>
        <Mark />
        <span>WINFRABR / ESTUDOS EM 3D</span>
        <a href="?estudo=azul&motion=full#clientes">
          Clientes preservados <ArrowUpRightIcon size={16} />
        </a>
      </header>
      <main>
        <div className="vg-intro">
          <span>SEIS CAPAS. SEIS CENAS.</span>
          <h1>
            Ideias que
            <br />
            ganham <em>dimensão.</em>
          </h1>
          <p>
            Interfaces, dispositivos e conexões.
            <br />
            Explore cada proposta em movimento.
          </p>
        </div>
        <div className="vg-grid">
          {propostas.map((p) => (
            <article key={p.id}>
              <a
                className={"vg-image vg-" + p.tema}
                href={urlProposta(p.id)}
                aria-label={"Abrir " + p.nome}
              >
                {previews[`./midia/${p.id}-capa.webp`] ? (
                  <img
                    src={previews[`./midia/${p.id}-capa.webp`]}
                    alt={"Capa " + p.nome}
                    width="1280"
                    height="800"
                    loading={Number(p.n) > 2 ? "lazy" : "eager"}
                  />
                ) : (
                  <span>{p.nome}</span>
                )}
                <span className="vg-view">
                  Explorar em 3D <ArrowUpRightIcon size={18} />
                </span>
              </a>
              <div className="vg-title">
                <span>{p.n}</span>
                <h2>
                  <a href={urlProposta(p.id)}>{p.nome}</a>
                </h2>
                <ArrowUpRightIcon size={22} />
              </div>
              <p>{p.cena}</p>
            </article>
          ))}
        </div>
      </main>
      <footer>
        <Mark />
        <span>
          Protótipos locais · Clientes “Em construção” preservados · Briefing
          sem envio.
        </span>
      </footer>
    </div>
  );
}
