import { useId, useState } from 'react';
import './agenda.css';
import { CalendarBlankIcon } from '@phosphor-icons/react/dist/csr/CalendarBlank';
import { CheckIcon } from '@phosphor-icons/react/dist/csr/Check';

export const dias = [
  { id: 'ter', nome: 'Terça-feira' },
  { id: 'qua', nome: 'Quarta-feira' },
];
export const horarios = ['09:00', '10:00', '14:00'];
export const compromisso = 'Visita técnica';
export const agendaInicial = {
  ter: { '10:00': 'Revisão elétrica' },
  qua: { '14:00': 'Instalação' },
};

export function Agenda({ compacta = false }) {
  const id = useId();
  const [dia, setDia] = useState('ter'),
    [hora, setHora] = useState(''),
    [reservas, setReservas] = useState({ ter: {}, qua: {} }),
    [aviso, setAviso] = useState('');
  const ocupados = { ...agendaInicial[dia], ...reservas[dia] };
  const livres = horarios.filter((h) => !ocupados[h]);
  const nomeDia = dias.find((d) => d.id === dia).nome.toLowerCase();
  function escolherDia(novoDia) {
    setDia(novoDia);
    setHora('');
    setAviso('');
  }
  function confirmar() {
    if (!hora || ocupados[hora]) return;
    setReservas((r) => ({ ...r, [dia]: { ...r[dia], [hora]: compromisso } }));
    setAviso('Visita reservada para ' + nomeDia + ' às ' + hora + '.');
    setHora('');
  }
  function remover(h) {
    setReservas((r) => {
      const proximas = { ...r[dia] };
      delete proximas[h];
      return { ...r, [dia]: proximas };
    });
    setAviso('Reserva desfeita. ' + h + ' está livre novamente.');
  }
  return (
    <div className={'agenda-demo' + (compacta ? ' compacta' : '')}>
      {!compacta && (
        <div className="agenda-ident">
          <CalendarBlankIcon aria-hidden="true" size={21} />
          <span>Agenda da equipe</span>
        </div>
      )}
      <div className="agenda-dia">
        <label htmlFor={id}>Dia da visita</label>
        <select
          id={id}
          value={dia}
          onChange={(e) => escolherDia(e.target.value)}
        >
          {dias.map((d) => (
            <option value={d.id} key={d.id}>
              {d.nome}
            </option>
          ))}
        </select>
      </div>
      <div className="agenda-opcoes" role="group" aria-label="Escolher horário">
        {horarios.map((h) => (
          <button
            type="button"
            key={h}
            disabled={!!ocupados[h]}
            aria-pressed={h === hora}
            onClick={() => {
              setHora(h);
              setAviso('');
            }}
          >
            <strong>{h}</strong>
            <span>{ocupados[h] ? 'Ocupado' : 'Livre'}</span>
          </button>
        ))}
      </div>
      {!compacta && (
        <div className="compromissos">
          <span>Compromissos do dia</span>
          <ul>
            {horarios
              .filter((h) => ocupados[h])
              .map((h) => (
                <li key={h}>
                  <time>{h}</time>
                  <b>{ocupados[h]}</b>
                  {reservas[dia][h] && (
                    <button
                      type="button"
                      aria-label={'Desfazer reserva das ' + h}
                      onClick={() => remover(h)}
                    >
                      Desfazer
                    </button>
                  )}
                </li>
              ))}
          </ul>
        </div>
      )}
      <div className="agenda-acoes">
        <button
          type="button"
          className="acao-produto"
          disabled={!hora || !!ocupados[hora]}
          onClick={confirmar}
        >
          <CheckIcon aria-hidden="true" size={17} />
          Reservar horário
        </button>
        {compacta && Object.keys(reservas[dia]).length > 0 && (
          <button
            type="button"
            className="acao-simples"
            onClick={() => remover(Object.keys(reservas[dia]).at(-1))}
          >
            Desfazer reserva
          </button>
        )}
      </div>
      <p className="aviso-demo" role="status">
        {aviso ||
          (livres.length
            ? 'Escolha um horário livre para a visita.'
            : 'Todos os horários deste dia estão ocupados.')}
      </p>
    </div>
  );
}
