import { useRef } from "react";
import { UsersThreeIcon } from "@phosphor-icons/react/dist/csr/UsersThree";
import { UserIcon } from "@phosphor-icons/react/dist/csr/User";
import { PackageIcon } from "@phosphor-icons/react/dist/csr/Package";
import teclaBranca from "./base/selecionada/tecla.webp";
import teclaAzul from "./midia/tecla-azul.webp";
import enter from "./base/selecionada/enter.webp";
import { ETAPAS } from "./textos.js";
import { useEntrou } from "./movimento.js";

// Como trabalhamos: as quatro etapas lado a lado, cada uma com a sua tecla.
// Quando a etapa chega à tela, a tecla é apertada, o cabo segue para a próxima
// e sai dela o que você recebe. Lado a lado, a ordem vem do atraso de cada uma.
function Etapa({ x, i }) {
  const ref = useRef(null);
  const entrou = useEntrou(ref, "0px 0px -22% 0px");
  return (
    <li ref={ref} className="ct3-etapa" style={{ "--i": i }} data-entrou={entrou}>
      <div className="ct3-cabeca" aria-hidden="true">
        {i < ETAPAS.length - 1 && <i className="ct3-fio" />}
        <div className="ct3-tecla">
          <img src={teclaBranca} alt="" draggable="false" />
          <img className="ct3-azul" src={teclaAzul} alt="" draggable="false" />
          <span>
            <b>{i + 1}</b>
            <em>{x.nome}</em>
          </span>
        </div>
      </div>
      <h3>
        <span className="sr">
          Etapa {i + 1}, {x.nome}:{" "}
        </span>
        {x.resumo}
      </h3>
      <div className="ct3-recebe">
        <p>
          <PackageIcon weight="bold" aria-hidden="true" /> Você recebe
        </p>
        <p>{x.recebe}</p>
      </div>
      <dl>
        <div>
          <dt>
            <UsersThreeIcon weight="bold" aria-hidden="true" /> A gente
          </dt>
          <dd>{x.gente}</dd>
        </div>
        <div>
          <dt>
            <UserIcon weight="bold" aria-hidden="true" /> Você
          </dt>
          <dd>{x.voce}</dd>
        </div>
      </dl>
    </li>
  );
}

export function Metodo() {
  return (
    <section className="ct ct3" id="metodo" aria-labelledby="titulo-metodo">
      <div className="limite">
        <header className="ct-topo">
          <p className="sobretitulo">
            <i aria-hidden="true" />
            Como trabalhamos
          </p>
          <h2 id="titulo-metodo">
            Quatro teclas <em>entre o problema e o resultado.</em>
          </h2>
          <p>Você acompanha cada etapa e só seguimos para a próxima quando a anterior fez sentido para você.</p>
        </header>

        <ol className="ct3-etapas">
          {ETAPAS.map((x, i) => (
            <Etapa key={x.nome} x={x} i={i} />
          ))}
        </ol>

        <a className="ct-enter" href="#contato">
          <img src={enter} alt="" draggable="false" />
          <span>Começar pela etapa 1</span>
        </a>
      </div>
    </section>
  );
}
