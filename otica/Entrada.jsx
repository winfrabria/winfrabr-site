import { Icon } from './interface.jsx';
import { Vitrine3D } from './Vitrine3D.jsx';
import { direcaoAtual, principal, direcoes, linkDirecao } from './direcoes.js';
import './direcoes-layout.css';
export function Entrada({ openBrief, motion }) {
  const d = direcaoAtual || principal,
    i = direcoes.indexOf(d);
  return (
    <section
      className={'entrada-estudio entrada-conectada entrada-' + d.id}
      aria-labelledby="capa-titulo"
    >
      <div className="limite entrada-layout">
        <div className="entrada-texto">
          <p className="entrada-oficio">
            {direcaoAtual ? d.tipo : 'Estúdio de desenvolvimento'}
          </p>
          <h1 id="capa-titulo">
            {direcaoAtual ? d.titulo[0] : 'Sites e software'}
            <br />
            <em>{direcaoAtual ? d.titulo[1] : 'sob medida.'}</em>
          </h1>
          <p className="entrada-resumo">
            {direcaoAtual
              ? d.texto
              : 'Criamos o site que seu cliente visita e o software que sua equipe usa todos os dias.'}
          </p>
          <div className="entrada-acoes">
            <button
              type="button"
              className="botao azul"
              aria-haspopup="dialog"
              onClick={() => openBrief()}
            >
              Conte seu projeto <Icon name="diagonal" size={16} />
            </button>
            <a href="#solucoes">
              Ver especialidades <Icon name="down" size={16} />
            </a>
          </div>
        </div>
        <Vitrine3D motion={motion} direcao={d} />
      </div>
      {direcaoAtual && (
        <nav className="limite navegar-estudos" aria-label="Comparar propostas">
          <a href={linkDirecao()}>
            <Icon name="back" size={14} /> Seis propostas
          </a>
          <a href="#clientes">Clientes</a>
          <a href="#solucoes">{d.servicos}</a>
          <a href={linkDirecao(direcoes[(i + 1) % 6].id)}>
            Próxima <Icon name="arrow" size={14} />
          </a>
        </nav>
      )}
    </section>
  );
}
