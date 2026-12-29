import { useState } from 'react';
import { useFluxoDeEdicoes } from './compartilhado/fluxo.ts';
import { Rodape } from './compartilhado/Rodape.tsx';
import { useSemente } from './compartilhado/useSemente.ts';
import { Historia } from './historia/Historia.tsx';
import { Laboratorio } from './Laboratorio.tsx';
import { Reserva } from './nucleo/reserva.ts';
import { skin } from './skins/index.ts';

const reserva = new Reserva();

export function App() {
  const [tela, setTela] = useState<'historia' | 'laboratorio'>('historia');
  const estado = useFluxoDeEdicoes(reserva);
  const semente = useSemente(reserva);

  return (
    <main>
      <header>
        <h1><img src={skin.logo} alt="Probability Hell" /></h1>
        <button className="link" onClick={() => setTela(tela === 'historia' ? 'laboratorio' : 'historia')}>
          {tela === 'historia' ? 'Pular para o laboratório' : 'Voltar à história'}
        </button>
      </header>
      {/* A história fica montada para não se perder ao visitar o laboratório. */}
      <div hidden={tela !== 'historia'}>
        <Historia reserva={reserva} semente={semente.semente} abrirLaboratorio={() => setTela('laboratorio')} />
      </div>
      <div hidden={tela !== 'laboratorio'}>
        <Laboratorio reserva={reserva} semente={semente.semente} />
      </div>
      <Rodape semente={semente} estado={estado} />
    </main>
  );
}
