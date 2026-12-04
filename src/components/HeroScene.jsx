import { useState } from 'react';
import { ArrowLeftIcon, ArrowRightIcon, StackIcon } from './Icons';
import { StudioObject } from './StudioObject';

export function HeroScene({ motion, hidden }) {
  const [separated, setSeparated] = useState(false),
    [turn, setTurn] = useState(0);
  return (
    <figure className="hero-studio">
      <div className="studio-theatre">
        <div className="studio-floor" aria-hidden="true" />
        <StudioObject
          model="terminal"
          motion={motion}
          hidden={hidden}
          separated={separated}
          turn={turn}
          label="Estação WinfraBR em 3D, com monitor, teclado e mouse. O monitor mostra um nó prateado sobre uma tela azul."
        />
      </div>
      <figcaption className="studio-controls">
        <span className="orbit-controls" role="group" aria-label="Girar a estação">
          <button
            type="button"
            aria-label="Girar para a esquerda"
            onClick={() => setTurn((value) => value - 1)}
          >
            <ArrowLeftIcon size={16} />
          </button>
          <button
            type="button"
            aria-label="Girar para a direita"
            onClick={() => setTurn((value) => value + 1)}
          >
            <ArrowRightIcon size={16} />
          </button>
        </span>
        <span className="drag-tip">Arraste para girar</span>
        <button
          type="button"
          className="layer-switch"
          aria-pressed={separated}
          onClick={() => setSeparated(!separated)}
        >
          <StackIcon size={17} aria-hidden="true" />
          {separated ? 'Montar estação' : 'Separar peças'}
        </button>
      </figcaption>
    </figure>
  );
}
