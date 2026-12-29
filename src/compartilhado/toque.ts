import type { MouseEvent } from 'react';
import type { Toque } from '../nucleo/gerador.ts';

export function lerToque(e: MouseEvent): Toque {
  // detail 0 = acionado pelo teclado, sem posição na tela.
  const teclado = e.detail === 0;
  return {
    x: teclado ? 0 : e.clientX,
    y: teclado ? 0 : e.clientY,
    instante: performance.timeOrigin + performance.now(),
  };
}
