import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Mark } from "../interface.jsx";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { ArrowDownIcon } from "@phosphor-icons/react/dist/csr/ArrowDown";
import { PauseIcon } from "@phosphor-icons/react/dist/csr/Pause";
import { PlayIcon } from "@phosphor-icons/react/dist/csr/Play";
import { ArrowsClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowsClockwise";
import { ClientesAprovados } from "../estudos2/ClientesAprovados.jsx";
import { propostas, urlProposta } from "./direcoes.js";
import "./experiencias.css";
import "./clientes.css";
const Briefing = lazy(() =>
  import("../Briefing.jsx").then((m) => ({ default: m.Briefing })),
);
const posters = import.meta.glob("./midia/*-poster.webp", {
  eager: true,
  query: "?url",
  import: "default",
});
const params = new URLSearchParams(location.search);
const config =
  propostas.find((d) => d.id === params.get("volume")) || propostas[0];
const inicial = () =>
  params.get("motion") === "full" ||
  (params.get("motion") !== "off" &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches);

function Cena({ motion }) {
  const host = useRef(null),
    engine = useRef(null),
    active = useRef(motion);
  const [ready, setReady] = useState(false),
    [failed, setFailed] = useState(false);
  const poster = posters[`./midia/${config.id}-poster.webp`];
  useEffect(() => {
    if (params.get("view") === "static") {
      setFailed(true);
      return;
    }
    let alive = true;
    let instance;
    const frame = requestAnimationFrame(async () => {
      try {
        const { iniciarCena } = await import("./motor.js");
        if (!alive) return;
        instance = await iniciarCena(host.current, config, {
          motion: active.current,
          onReady: () => alive && setReady(true),
          onFailure: () => alive && setFailed(true),
        });
        if (!alive) {
          instance.dispose();
          return;
        }
        engine.current = instance;
        instance.setMotion(active.current);
      } catch (error) {
        if (alive) setFailed(true);
        console.error("Não foi possível iniciar a cena 3D.", error);
      }
    });
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      instance?.dispose();
      engine.current = null;
    };
  }, []);
  useEffect(() => {
    active.current = motion;
    engine.current?.setMotion(motion);
  }, [motion]);
  return (
    <figure
      className={"vo-art" + (ready && !failed ? " is-ready" : "")}
      aria-label={config.cena}
    >
      {poster && (!ready || failed) && (
        <img
          className="vo-poster"
          src={poster}
          alt=""
          width="1200"
          height="900"
        />
      )}
      {!ready && !poster && !failed && (
        <span className="vo-loading" role="status">
          Preparando a experiência…
        </span>
      )}
      <div
        className="vo-canvas"
        ref={host}
        data-failed={failed ? "yes" : "no"}
      />
      {failed && <p className="vo-fallback">Prévia estática da cena 3D.</p>}
      <figcaption>
        <span>{config.produto}</span>
        {!failed && (
          <button
            type="button"
            onClick={() => engine.current?.outroAngulo()}
            disabled={!ready}
            aria-label="Ver a cena por outro ângulo"
          >
            <ArrowsClockwiseIcon size={17} />
            <span>Outro ângulo</span>
          </button>
        )}
      </figcaption>
    </figure>
  );
}
function Abertura({ motion, openBrief }) {
  return (
    <section
      className={"vo-hero vo-" + config.id + " vo-" + config.tema}
      aria-labelledby="vo-title"
    >
      <div className="vo-copy">
        <span className="vo-eyebrow">
          <span />
          DESIGN + DESENVOLVIMENTO
        </span>
        <h1 id="vo-title">
          <span>{config.titulo[0]}</span>
          <em>{config.titulo[1]}</em>
        </h1>
        <p className="vo-description">{config.texto}</p>
        <div className="vo-actions">
          <button className="vo-primary" onClick={() => openBrief()}>
            <span>Conte sua ideia</span>
            <ArrowUpRightIcon size={22} />
          </button>
          <a href="#clientes">
            Conheça a WinfraBR <ArrowDownIcon size={18} />
          </a>
        </div>
      </div>
      <Cena motion={motion} />
      <div className="vo-caption">
        <span>Sites. Software. Possibilidades.</span>
        <span>{config.gesto}</span>
        <a href="#clientes" aria-label="Conhecer nossos clientes">
          <ArrowDownIcon size={20} />
        </a>
      </div>
    </section>
  );
}
export default function Experiencias() {
  const [motion, setMotion] = useState(inicial),
    manual = useRef(false),
    [brief, setBrief] = useState(false),
    [draft, setDraft] = useState({
      need: "",
      context: "",
      name: "",
      email: "",
    }),
    [step, setStep] = useState(0),
    [editandoResumo, setEditandoResumo] = useState(false);
  useEffect(() => {
    document.title = `${config.nome} — WinfraBR`;
    document.documentElement.dataset.motion = motion ? "on" : "off";
  }, [motion]);
  useEffect(() => {
    const q = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      if (!manual.current && !params.has("motion")) setMotion(!q.matches);
    };
    q.addEventListener("change", update);
    return () => q.removeEventListener("change", update);
  }, []);
  async function openBrief(need) {
    await import("../briefing.css");
    if (need) {
      setDraft((d) => ({ ...d, need }));
      setStep(0);
    }
    setBrief(true);
  }
  return (
    <div className="vo-site">
      <a href="#vo-title" className="pular">
        Pular para o conteúdo
      </a>
      <div className="vo-review">
        <a href={urlProposta()}>Comparar as seis capas</a>
        <nav aria-label="Propostas de capa">
          {propostas.map((d) => (
            <a
              key={d.id}
              href={urlProposta(d.id)}
              aria-current={d.id === config.id ? "page" : undefined}
              title={d.nome}
            >
              {d.n}
              <span>{d.nome}</span>
            </a>
          ))}
        </nav>
      </div>
      <header className="vo-header">
        <a href="#" aria-label="WinfraBR — início">
          <Mark />
        </a>
        <nav aria-label="Principal">
          <a href="#clientes">Clientes</a>
          <a href="#possibilidades">O que criamos</a>
        </nav>
        <div className="vo-header-actions">
          <button
            className="vo-motion"
            aria-label={motion ? "Pausar animações" : "Ativar animações"}
            onClick={() => {
              manual.current = true;
              setMotion(!motion);
            }}
          >
            {motion ? <PauseIcon size={17} /> : <PlayIcon size={17} />}
          </button>
          <button
            className="vo-header-cta"
            aria-label="Vamos conversar"
            onClick={() => openBrief()}
          >
            <span className="vo-talk-long">Vamos conversar</span>
            <span className="vo-talk-short">Conversar</span>
            <ArrowUpRightIcon size={19} />
          </button>
        </div>
      </header>
      <main>
        <Abertura motion={motion} openBrief={openBrief} />
        <ClientesAprovados />
        <section className="vo-possibilidades" id="possibilidades">
          <div>
            <span className="vo-eyebrow">FEITO PARA O SEU NEGÓCIO</span>
            <h2>
              Qual é a sua
              <br />
              <em>próxima ideia?</em>
            </h2>
          </div>
          <div className="vo-service-list">
            {[
              [
                "sites",
                "Um site com a sua identidade.",
                "Para apresentar sua marca, seus serviços e suas possibilidades.",
              ],
              [
                "systems",
                "Um software do seu jeito.",
                "As funções e a experiência que a sua ideia precisa.",
              ],
              [
                "apps",
                "Um aplicativo para estar perto.",
                "Uma experiência feita para acompanhar as pessoas.",
              ],
              [
                "ai",
                "Uma rotina mais inteligente.",
                "IA e automações conectadas ao que você precisa fazer.",
              ],
            ].map(([id, title, text], i) => (
              <button key={id} onClick={() => openBrief(id)}>
                <span className="vo-service-number">0{i + 1}</span>
                <span>
                  <strong>{title}</strong>
                  <small>{text}</small>
                </span>
                <ArrowUpRightIcon size={24} />
              </button>
            ))}
          </div>
        </section>
      </main>
      <footer className="vo-footer">
        <Mark />
        <span>Design e desenvolvimento, juntos.</span>
        <a href={urlProposta()}>
          Ver as outras capas <ArrowUpRightIcon size={17} />
        </a>
      </footer>
      {brief && (
        <Suspense fallback={null}>
          <Briefing
            onClose={() => setBrief(false)}
            draft={draft}
            setDraft={setDraft}
            step={step}
            setStep={setStep}
            editandoResumo={editandoResumo}
            setEditandoResumo={setEditandoResumo}
          />
        </Suspense>
      )}
    </div>
  );
}
