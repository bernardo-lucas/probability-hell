import { useState } from 'react';
import { PainelDeJogo } from './compartilhado/PainelDeJogo.tsx';
import type { Reserva } from './nucleo/reserva.ts';
import { objetos } from './objetos/registro.ts';

export function Laboratorio({ reserva, semente }: { reserva: Reserva; semente: string }) {
  const [ativo, setAtivo] = useState(objetos[0].id);
  return (
    <>
      <nav aria-label="Objetos">
        {objetos.map((o) => (
          <button key={o.id} aria-pressed={o.id === ativo} onClick={() => setAtivo(o.id)}>
            {o.nome}
          </button>
        ))}
      </nav>
      {/* Todos ficam montados para cada um guardar sua contagem. */}
      {objetos.map((o) => (
        <div key={o.id} hidden={o.id !== ativo}>
          <PainelDeJogo objeto={o} reserva={reserva} semente={semente} />
        </div>
      ))}
    </>
  );
}
