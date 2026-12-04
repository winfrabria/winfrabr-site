import { useState } from "react";
import { Mark } from "../interface.jsx";
import { Seta } from "./Telas.jsx";
import { conceitos, linkEstudo } from "./conceitos.js";
import { direcoes, linkDirecao } from "../estudos2/direcoes.js";
import { alternativas, linkAlternativa } from "../estudos3/direcoes.js";
import "./galeria.css";
const previews = import.meta.glob("./midia/*-preview.webp", {
  eager: true,
  query: "?url",
  import: "default",
});
const novasPreviews = import.meta.glob("../estudos2/midia/*-preview.webp", {
  eager: true,
  query: "?url",
  import: "default",
});
const alternativasPreviews = import.meta.glob(
  "../estudos3/midia/*-preview.webp",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);
export function NovaGaleria() {
  const rodada = new URLSearchParams(location.search).get("capas");
  const terceira = rodada === "explorar";
  const nova = terceira || rodada === "novas";
  const lista = terceira ? alternativas : nova ? direcoes : conceitos;
  const link = terceira ? linkAlternativa : nova ? linkDirecao : linkEstudo;
  const [secao, setSecao] = useState(() =>
    location.hash === "#clientes" && !nova
      ? "clientes"
      : ["#servicos", "#solucoes"].includes(location.hash)
        ? "solucoes"
        : "capa",
  );
  return (
    <div className="ng-page">
      <header>
        <a href="?" aria-label="WinfraBR — site principal">
          <Mark />
        </a>
        <span>Estudos de direção visual · 23.11.2026</span>
        <a href="?">
          Site principal <Seta size={16} />
        </a>
      </header>
      <main>
        <div className="ng-heading">
          <span>WINFRABR / NOVAS POSSIBILIDADES</span>
          {terceira ? (
            <h1>
              Outras ideias.
              <br />
              <em>Novas experiências.</em>
            </h1>
          ) : nova ? (
            <h1>
              Mais seis caminhos.
              <br />
              <em>Novas possibilidades.</em>
            </h1>
          ) : (
            <h1>
              Seis formas de
              <br />
              abrir uma <em>boa conversa.</em>
            </h1>
          )}
          <div>
            <p>
              {terceira
                ? "Seis novas composições, com exemplos de produtos diferentes. A seção de clientes mantém a versão Em construção."
                : nova
                  ? "Novas capas e novas composições de serviços. A faixa de clientes é a mesma de Em construção, que você escolheu."
                  : "Capa, clientes e soluções. Explore cada direção no site e experimente as interfaces."}
            </p>
            <a
              className="ng-round-link"
              href={nova ? "?capas=todas" : "?capas=novas"}
            >
              {terceira ? "Ver a primeira rodada" : nova ? "Ver a rodada anterior" : "Ver as seis novas propostas"}{" "}
              ↗
            </a>
            {!terceira && (
              <a className="ng-round-link" href="?capas=explorar">
                Ver a rodada mais recente ↗
              </a>
            )}
            {terceira && (
              <a className="ng-round-link" href="?capas=novas">
                Ver a segunda rodada ↗
              </a>
            )}
            <div
              className="ng-tabs"
              role="group"
              aria-label="Seção para comparar"
            >
              {(nova
                ? ["capa", "solucoes"]
                : ["capa", "clientes", "solucoes"]
              ).map((s) => (
                <button
                  key={s}
                  aria-pressed={secao === s}
                  onClick={() => {
                    setSecao(s);
                    history.replaceState(
                      null,
                      "",
                      location.pathname +
                        location.search +
                        (s === "capa" ? "" : "#" + s),
                    );
                  }}
                >
                  {
                    {
                      capa: "Capas",
                      clientes: "Clientes",
                      solucoes: "Soluções",
                    }[s]
                  }
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="ng-grid">
          {lista.map((c, i) => {
            const path = terceira
              ? alternativasPreviews[
                  `../estudos3/midia/${c.id}-${secao}-preview.webp`
                ]
              : nova
                ? novasPreviews[
                    `../estudos2/midia/${c.id}-${secao}-preview.webp`
                  ]
                : previews[`./midia/${c.id}-${secao}-preview.webp`];
            return (
              <article key={c.id}>
                <a
                  className={"ng-preview ng-preview-" + c.id}
                  href={link(c.id) + (secao === "capa" ? "" : "#" + secao)}
                  aria-label={
                    "Abrir " +
                    c.nome +
                    " — " +
                    {
                      capa: "capa",
                      clientes: "clientes",
                      solucoes: "soluções",
                    }[secao]
                  }
                >
                  {path ? (
                    <img
                      src={path}
                      alt={"Prévia real da proposta " + c.nome}
                      loading={i < 2 ? "eager" : "lazy"}
                      width="1120"
                      height="747"
                    />
                  ) : (
                    <span>{c.nome}</span>
                  )}
                  <span className="ng-open">
                    Abrir proposta <Seta size={18} />
                  </span>
                </a>
                <div className="ng-card-title">
                  <span>0{i + 1}</span>
                  <h2>
                    <a href={link(c.id)}>{c.nome}</a>
                  </h2>
                  <Seta size={22} />
                </div>
                <p>
                  {secao === "capa"
                    ? c.resumo
                    : c[secao === "clientes" ? "clientes" : "servicos"]}
                </p>
              </article>
            );
          })}
        </div>
      </main>
      <footer>
        <Mark />
        <span>Protótipos locais para avaliação.</span>
      </footer>
    </div>
  );
}
