import { describe, expect, it } from 'vitest';
import { chanceDeCoincidencia, diasRepetidos, sortearAniversarios } from './aniversarios.ts';
import { criarGerador } from './gerador.ts';

describe('aniversários', () => {
  it('com 23 pessoas a chance é de 50,7%', () => {
    expect(chanceDeCoincidencia()).toBeCloseTo(0.507297, 5);
  });

  it('aponta só os dias repetidos', () => {
    expect([...diasRepetidos([1, 2, 3, 2, 2, 9, 1])].sort()).toEqual([1, 2]);
  });

  it('a simulação se aproxima da teoria', () => {
    const g = criarGerador({ semente: 'FUTEBOL', toque: { x: 1, y: 2, instante: 3 }, mundo: [1, 0, 1] });
    let com = 0;
    for (let i = 0; i < 4000; i++) if (diasRepetidos(sortearAniversarios(g)).size) com++;
    expect(Math.abs(com / 4000 - chanceDeCoincidencia())).toBeLessThan(0.03);
  }, 30_000);
});
