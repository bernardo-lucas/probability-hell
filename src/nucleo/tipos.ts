import type { ComponentType } from 'react';
import type { FonteDeSorteio } from './gerador.ts';

export interface Resultado {
  id: string;
  rotulo: string;
  /** Probabilidade teórica, entre 0 e 1. */
  probabilidade: number;
}

export interface PropsAnimacao {
  /** Último resultado sorteado, ou null antes da primeira jogada. */
  resultado: string | null;
  /** Verdadeiro enquanto a animação de uma jogada única deve rodar. */
  jogando: boolean;
}

/** Contrato que cada objeto de probabilidade implementa. */
export interface ObjetoDeProbabilidade {
  id: string;
  nome: string;
  resultados: Resultado[];
  duracaoMs: number;
  /** Devolve o id do resultado. */
  sortear(fonte: FonteDeSorteio): string;
  Animacao: ComponentType<PropsAnimacao>;
}
