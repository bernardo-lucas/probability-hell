import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { BITS_DO_MUNDO, criarGerador, type FonteDeSorteio, type Toque } from '../nucleo/gerador.ts';
import type { Reserva } from '../nucleo/reserva.ts';
import { sortearSemente } from '../nucleo/semente.ts';

/** Entrega um gerador novo (semente, toque e mundo) assim que houver bits. */
export function useSorteio(reserva: Reserva, semente: string) {
  const [esperando, setEsperando] = useState(false);
  const pedido = useRef<{ toque: Toque; semente: string; usar: (g: FonteDeSorteio) => void } | null>(null);
  const versao = useSyncExternalStore(reserva.assinar, reserva.obterVersao);

  function tentar() {
    const p = pedido.current;
    if (!p) return;
    // Sai do pedido antes de retirar, porque retirar avisa os ouvintes.
    pedido.current = null;
    const bits = reserva.retirar(BITS_DO_MUNDO);
    if (!bits) {
      pedido.current = p;
      setEsperando(true);
      return;
    }
    setEsperando(false);
    const mundo = bits.map((b) => b.valor);
    const usada = p.semente || sortearSemente(criarGerador({ semente: '', toque: p.toque, mundo }));
    p.usar(criarGerador({ semente: usada, toque: p.toque, mundo }));
  }

  useEffect(tentar, [versao]);

  return {
    esperando,
    pedir(toque: Toque, usar: (g: FonteDeSorteio) => void) {
      if (pedido.current) return;
      pedido.current = { toque, semente, usar };
      tentar();
    },
  };
}
