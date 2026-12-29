import type { ObjetoDeProbabilidade } from '../../nucleo/tipos.ts';
import { sortearUniforme } from '../../nucleo/uniforme.ts';
import { AnimacaoMoeda } from './Animacao.tsx';
import { resultados } from './definicao.ts';

export const moeda: ObjetoDeProbabilidade = {
  id: 'moeda',
  nome: 'Moeda',
  resultados,
  duracaoMs: 900,
  sortear: (fonte) => sortearUniforme(resultados, fonte),
  Animacao: AnimacaoMoeda,
};
