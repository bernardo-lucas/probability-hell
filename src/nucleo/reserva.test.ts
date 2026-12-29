import { describe, expect, it } from 'vitest';
import { edicaoFalsa } from './apoio-teste.ts';
import { quiQuadrado } from './estatistica.ts';
import { Reserva } from './reserva.ts';

function cheia(quantidade: number) {
  const r = new Reserva(quantidade);
  for (let i = 0; i < quantidade; i++) r.alimentar(edicaoFalsa(i), i);
  return r;
}

describe('Reserva', () => {
  it('não entrega nem gasta bits se não houver o bastante', () => {
    const r = cheia(5);
    expect(r.retirar(6)).toBeNull();
    expect(r.tamanho).toBe(5);
  });

  it('cada bit sai uma única vez', () => {
    const r = cheia(5);
    expect(r.retirar(3)!.map((b) => b.origem)).toEqual(['Página 0', 'Página 1', 'Página 2']);
    expect(r.tamanho).toBe(2);
  });

  it('respeita a capacidade', () => {
    const r = cheia(10);
    r.alimentar(edicaoFalsa(99), 99);
    expect(r.tamanho).toBe(10);
  });

  // Entradas muito parecidas entre si: verifica se o misturador as espalha.
  it('espalha entradas parecidas em 0 e 1 na mesma proporção', () => {
    const bits = cheia(20_000).retirar(20_000)!;
    const uns = bits.filter((b) => b.valor).length;
    expect(quiQuadrado([bits.length - uns, uns], [0.5, 0.5])).toBeLessThan(10.83);
  }, 30_000);
});
