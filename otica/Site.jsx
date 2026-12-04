import {
  lazy,
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Icon, Mark } from "./interface.jsx";
import { Estudio } from "./Arquivo.jsx";
import { BRIEFING_NEEDS } from "../src/briefing.js";
import { Metodo, Duvidas, Contato, Rodape } from "./Capitulos.jsx";
const emptyDraft = { need: "", context: "", name: "", email: "" };
const Briefing = lazy(() =>
  import("./Briefing.jsx").then((m) => ({ default: m.Briefing })),
);
import "./editorial-comum.css";

const routes = [
  ["clientes", "Clientes"],
  ["solucoes", "Especialidades"],
  ["metodo", "Método"],
  ["estudio", "A WinfraBR"],
  ["duvidas", "Dúvidas"],
  ["contato", "Contato"],
];
const requestedMotion = new URLSearchParams(location.search).get("motion");
const motionPreferenceKey = "winfrabr:motion";
function savedMotion() {
  try {
    const preference = localStorage.getItem(motionPreferenceKey);
    return preference === "on" ? true : preference === "off" ? false : null;
  } catch {
    return null;
  }
}
function initialMotion() {
  if (requestedMotion === "full") return true;
  if (requestedMotion === "off") return false;
  return savedMotion() ?? !matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Header({ openBrief }) {
  const [menu, setMenu] = useState(false),
    bar = useRef(null),
    trigger = useRef(null);
  useEffect(() => {
    if (!menu) return;
    function close(e) {
      if (e.key === "Escape") {
        setMenu(false);
        trigger.current?.focus();
      } else if (e.type === "pointerdown" && !bar.current?.contains(e.target))
        setMenu(false);
    }
    const media = matchMedia("(min-width: 1001px)");
    function wide() {
      if (media.matches) setMenu(false);
    }
    media.addEventListener("change", wide);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      media.removeEventListener("change", wide);
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [menu]);
  const links = routes.map(([id, label]) => (
    <a key={id} href={"#" + id} onClick={() => setMenu(false)}>
      {label}
    </a>
  ));
  return (
    <header className="cabecalho" ref={bar}>
      <div className="cabecalho-dentro">
        <a href="#inicio" className="logo-link" aria-label="WinfraBR — início">
          <Mark />
        </a>
        <nav className="nav-larga" aria-label="Principal">
          {links}
        </nav>
        <div className="cab-acoes">
          <button
            className="botao escuro nav-cta"
            onClick={() => {
              setMenu(false);
              openBrief();
            }}
          >
            <span className="acao-longa">Conte seu projeto</span>
            <span className="acao-curta">Briefing</span>
          </button>
          <button
            className="menu-toggle"
            ref={trigger}
            aria-expanded={menu}
            aria-controls="menu-painel"
            aria-label={menu ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenu(!menu)}
          >
            <Icon name={menu ? "close" : "menu"} />
          </button>
        </div>
        <nav
          className="menu-painel"
          id="menu-painel"
          aria-label="Menu de seções"
          hidden={!menu}
        >
          {links}
        </nav>
      </div>
    </header>
  );
}
export default function App({ abertura: Abertura, metodo: MetodoPagina = Metodo }) {
  const [motion, setMotion] = useState(initialMotion),
    manual = useRef(savedMotion() !== null);
  const [brief, setBrief] = useState(false),
    [draft, setDraft] = useState(emptyDraft),
    [step, setStep] = useState(0);
  const [editandoResumo, setEditandoResumo] = useState(false);
  useLayoutEffect(() => {
    // On a direct link the browser can look for the fragment before React mounts.
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ block: "start", behavior: "instant" });
  }, []);
  async function openBrief(need) {
    await Promise.all([import("./briefing.css"), import("./Briefing.jsx")]);
    if (BRIEFING_NEEDS.some((n) => n.id === need)) {
      setDraft((d) => ({ ...d, need }));
      setStep(0);
      setEditandoResumo(false);
    }
    setBrief(true);
  }
  useEffect(() => {
    document.documentElement.dataset.motion = motion ? "on" : "off";
  }, [motion]);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    function change() {
      if (
        !manual.current &&
        requestedMotion !== "full" &&
        requestedMotion !== "off"
      )
        setMotion(!media.matches);
    }
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.dataset.revealed = "yes";
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".sec").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <div id="inicio" />
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header openBrief={openBrief} />
      <main id="conteudo" tabIndex="-1">
        <Abertura openBrief={openBrief} motion={motion} />
        <MetodoPagina openBrief={openBrief} motion={motion} />
        <Estudio />
        <Duvidas />
        <Contato openBrief={openBrief} motion={motion} />
      </main>
      <Rodape
        openBrief={openBrief}
        motion={motion}
        toggleMotion={() => {
          manual.current = true;
          const nextMotion = !motion;
          setMotion(nextMotion);
          try {
            // Remember only this explicit preference, never briefing answers.
            localStorage.setItem(motionPreferenceKey, nextMotion ? "on" : "off");
          } catch {
            // The control still works when browser storage is unavailable.
          }
        }}
      />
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
    </>
  );
}
