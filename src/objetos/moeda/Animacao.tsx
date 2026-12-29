import type { PropsAnimacao } from '../../nucleo/tipos.ts';
import { skin } from '../../skins/index.ts';
import './moeda.css';

export function AnimacaoMoeda({ resultado, jogando }: PropsAnimacao) {
  const face = resultado === 'coroa' ? 'coroa' : 'cara';
  return (
    <img
      className={jogando ? 'moeda moeda--jogando' : 'moeda'}
      src={skin.moeda[face]}
      alt={resultado ? `Moeda mostrando ${face}` : 'Moeda parada'}
    />
  );
}
