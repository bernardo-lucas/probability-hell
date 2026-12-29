import { useEffect, useState } from 'react';
import type { PropsAnimacao } from '../../nucleo/tipos.ts';
import { skin } from '../../skins/index.ts';
import './dado.css';

export function AnimacaoDado({ resultado, jogando }: PropsAnimacao) {
  const [passo, setPasso] = useState(0);

  // Durante a jogada as faces passam em ordem fixa; no fim aparece a sorteada.
  useEffect(() => {
    if (!jogando) return;
    const t = setInterval(() => setPasso((p) => p + 1), 90);
    return () => clearInterval(t);
  }, [jogando]);

  const face = jogando ? (passo % 6) + 1 : Number(resultado ?? 1);
  return (
    <img
      className={jogando ? 'dado dado--jogando' : 'dado'}
      src={skin.dado[face - 1]}
      alt={jogando ? 'Dado rolando' : resultado ? `Dado mostrando ${face}` : 'Dado parado'}
    />
  );
}
