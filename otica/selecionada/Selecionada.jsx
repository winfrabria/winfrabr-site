import {
  createContext,
  lazy,
  Suspense,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Site from "../Site.jsx";
import { Capa } from "../estudos/NovasSecoes.jsx";
import { ClientesAprovados } from "../estudos2/ClientesAprovados.jsx";
import "./preservados.css";
import "./base.css";

const Solucoes = lazy(() =>
  import("./Solucoes.jsx").then((m) => ({ default: m.Solucoes })),
);
const MetodoRefinado = lazy(() =>
  import("./Metodo.jsx").then((m) => ({ default: m.MetodoRefinado })),
);

function Espaco({ id }) {
  return (
    <div
      id={id}
      className={"se-loading-section se-loading-" + id}
      aria-label="Carregando seção"
    />
  );
}
function QuandoProximo({ id, children }) {
  const ref = useRef(null),
    [visivel, setVisivel] = useState(() => location.hash.length > 1);
  useEffect(() => {
    if (visivel) return;
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisivel(true);
      },
      { rootMargin: "650px" },
    );
    if (ref.current) observer.observe(ref.current);
    const anchor = () => {
      if (location.hash.length > 1) setVisivel(true);
    };
    window.addEventListener("hashchange", anchor);
    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", anchor);
    };
  }, [id, visivel]);
  return visivel ? (
    <Suspense fallback={<Espaco id={id} />}>{children}</Suspense>
  ) : (
    <div ref={ref}>
      <Espaco id={id} />
    </div>
  );
}
function MetodoPagina(props) {
  return (
    <QuandoProximo id="metodo">
      <MetodoRefinado {...props} />
    </QuandoProximo>
  );
}

const Tema = createContext("claro");
function Inicio({ openBrief, motion }) {
  const tema = useContext(Tema);
  return (
    <div
      className="nt-nova-direcao nt-direcao-editorial"
      data-motion={motion ? "on" : "off"}
    >
      <Capa direcao="editorial" openBrief={openBrief} motion={motion} />
      <ClientesAprovados />
      <QuandoProximo id="solucoes">
        <Solucoes tema={tema} openBrief={openBrief} motion={motion} />
      </QuandoProximo>
    </div>
  );
}

export default function Selecionada({ revisao = true }) {
  const [tema, setTema] = useState("claro");
  return (
    <Tema.Provider value={tema}>
      <div className="se-proposta nt-proposta">
        {revisao && (
          <div className="se-review">
            <a href="?estudo=editorial&motion=full">Ver a proposta original</a>
            <span>Além da tela · composição selecionada</span>
            <div role="group" aria-label="Comparar a cor da seção de soluções">
              <span>Soluções</span>
              <button
                aria-pressed={tema === "claro"}
                onClick={() => setTema("claro")}
              >
                Claras
              </button>
              <button
                aria-pressed={tema === "escuro"}
                onClick={() => setTema("escuro")}
              >
                Escuras
              </button>
            </div>
          </div>
        )}
        <Site abertura={Inicio} metodo={MetodoPagina} />
      </div>
    </Tema.Provider>
  );
}
