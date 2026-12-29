import { describe, expect, it } from 'vitest';
import { quiQuadrado } from './estatistica.ts';
import { criarGerador, type Ingredientes } from './gerador.ts';
import { normalizarSemente, sortearSemente } from './semente.ts';

const base: Ingredientes = {
  semente: 'CLAUDEAI',
  toque: { x: 120, y: 300, instante: 1_800_000_000_000.5 },
  mundo: Array.from({ length: 64 }, (_, i) => (i % 3 === 0 ? 1 : 0)),
};

const sequencia = (i: Ingredientes) => {
  const g = criarGerador(i);
  return Array.from({ length: 40 }, () => g.inteiro(6));
};

describe('gerador', () => {
  it('com os mesmos ingredientes repete a sequência', () => {
    expect(sequencia(base)).toEqual(sequencia(base));
  });

  it.each<[string, Ingredientes]>([
    ['a semente', { ...base, semente: 'CLAUDEAJ' }],
    ['a posição do toque', { ...base, toque: { ...base.toque, x: 121 } }],
    ['o instante do toque', { ...base, toque: { ...base.toque, instante: base.toque.instante + 0.1 } }],
    ['um único bit do mundo', { ...base, mundo: base.mundo.map((b, i) => (i === 63 ? (b ? 0 : 1) : b)) }],
  ])('muda quando muda %s', (_, outros) => {
    expect(sequencia(outros)).not.toEqual(sequencia(base));
  });

  it.each([
    [2, 10.83],
    [6, 20.52],
    [52, 87.97],
  ])('distribui %i resultados de forma uniforme', (n, critico) => {
    const g = criarGerador(base);
    const contagens = Array<number>(n).fill(0);
    for (let i = 0; i < 30_000; i++) contagens[g.inteiro(n)]++;
    expect(quiQuadrado(contagens, Array(n).fill(1 / n))).toBeLessThan(critico);
  });

  it('um resultado não ajuda a prever o seguinte', () => {
    const g = criarGerador(base);
    const pares = Array<number>(36).fill(0);
    let anterior = g.inteiro(6);
    for (let i = 0; i < 36_000; i++) {
      const atual = g.inteiro(6);
      pares[anterior * 6 + atual]++;
      anterior = atual;
    }
    expect(quiQuadrado(pares, Array(36).fill(1 / 36))).toBeLessThan(66.62);
  });

  // O uso real é um gerador novo a cada jogada, com toques quase iguais.
  it('a primeira jogada de geradores vizinhos também é uniforme', () => {
    const contagens = Array<number>(6).fill(0);
    for (let i = 0; i < 12_000; i++) {
      const toque = { ...base.toque, instante: base.toque.instante + i };
      contagens[criarGerador({ ...base, toque }).inteiro(6)]++;
    }
    expect(quiQuadrado(contagens, Array(6).fill(1 / 6))).toBeLessThan(20.52);
  }, 30_000);

  it('recusa n inválido', () => {
    expect(() => criarGerador(base).inteiro(1)).toThrow(RangeError);
  });
});

describe('semente', () => {
  it.each([
    ['claudeai', 'CLAUDEAI'],
    ['João-ção 42!', 'JOAOCAO4'],
    ['a b_c', 'ABC'],
    ['ABCDEFGHIJK', 'ABCDEFGH'],
  ])('normaliza %s para %s', (entrada, saida) => {
    expect(normalizarSemente(entrada)).toBe(saida);
  });

  it('sorteada tem 8 letras maiúsculas ou números', () => {
    const g = criarGerador(base);
    for (let i = 0; i < 200; i++) expect(sortearSemente(g)).toMatch(/^[A-Z0-9]{8}$/);
  });
});
