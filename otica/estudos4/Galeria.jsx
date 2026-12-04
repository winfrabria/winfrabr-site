import { useState } from "react";
import { Mark } from "../interface.jsx";
import { Seta } from "../estudos/Telas.jsx";
import { caminhos, linkCaminho } from "./direcoes.js";
import "../estudos/galeria.css";
const previews = import.meta.glob("./midia/*-preview.webp", {
  eager: true,
  query: "?url",
  import: "default",
});
export default function Galeria() {
  const [section, setSection] = useState(
    location.hash === "#solucoes" ? "solucoes" : "capa",
  );
  return (
    <div className="ng-page">
      <header>
        <a href="?" aria-label="WinfraBR — site principal">
          <Mark />
        </a>
        <span>Estudos de criação · 23.11.2026</span>
        <a href="?capas=todas">
          Referências escolhidas <Seta size={16} />
        </a>
      </header>
      <main>
        <div className="ng-heading">
          <span>WINFRABR / A IDEIA GANHA FORMA</span>
          <h1>
            De volta
            <br />à <em>criação.</em>
          </h1>
          <div>
            <p>
              Seis composições a partir de Em construção e Uma ideia se abre.
              Cursor, seleção e interfaces em profundidade — com a WinfraBR no
              centro.
            </p>
            <a className="ng-round-link" href="?estudo=azul&motion=full">
              Referência: Em construção ↗
            </a>
            <a className="ng-round-link" href="?estudo=oficina&motion=full">
              Referência: Uma ideia se abre ↗
            </a>
            <div
              className="ng-tabs"
              role="group"
              aria-label="Seção para comparar"
            >
              {["capa", "solucoes"].map((s) => (
                <button
                  key={s}
                  aria-pressed={s === section}
                  onClick={() => {
                    setSection(s);
                    history.replaceState(
                      null,
                      "",
                      location.pathname +
                        location.search +
                        (s === "capa" ? "" : "#solucoes"),
                    );
                  }}
                >
                  {s === "capa" ? "Capas" : "Soluções"}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="ng-grid">
          {caminhos.map((d, i) => (
            <article key={d.id}>
              <a
                className={"ng-preview ng-preview-" + d.id}
                href={
                  linkCaminho(d.id) + (section === "capa" ? "" : "#solucoes")
                }
                aria-label={
                  "Abrir " +
                  d.nome +
                  " — " +
                  (section === "capa" ? "capa" : "soluções")
                }
              >
                {previews[`./midia/${d.id}-${section}-preview.webp`] ? (
                  <img
                    src={previews[`./midia/${d.id}-${section}-preview.webp`]}
                    alt={"Prévia real de " + d.nome}
                    width="1120"
                    height="747"
                    loading={i < 2 ? "eager" : "lazy"}
                  />
                ) : (
                  <span>{d.nome}</span>
                )}
                <span className="ng-open">
                  Explorar proposta <Seta size={18} />
                </span>
              </a>
              <div className="ng-card-title">
                <span>0{i + 1}</span>
                <h2>
                  <a href={linkCaminho(d.id)}>{d.nome}</a>
                </h2>
                <Seta size={22} />
              </div>
              <p>{section === "capa" ? d.resumo : d.servicos}</p>
            </article>
          ))}
        </div>
      </main>
      <footer>
        <Mark />
        <span>
          Prévia local · Clientes mantidos na versão Em construção · Briefing
          sem envio.
        </span>
      </footer>
    </div>
  );
}
