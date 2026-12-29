import { useEffect, useState, useSyncExternalStore } from 'react';
import { BITS_DO_MUNDO, criarGerador } from '../nucleo/gerador.ts';
import type { Reserva } from '../nucleo/reserva.ts';
import { normalizarSemente, sortearSemente } from '../nucleo/semente.ts';

/** A semente nasce sorteada das edições; se a pessoa digitar a dela, vale a dela. */
export function useSemente(reserva: Reserva) {
  const [semente, setSemente] = useState('');
  const [querSorteada, setQuerSorteada] = useState(true);
  const versao = useSyncExternalStore(reserva.assinar, reserva.obterVersao);

  useEffect(() => {
    if (!querSorteada) return;
    const bits = reserva.retirar(BITS_DO_MUNDO);
    if (!bits) return;
    const gerador = criarGerador({
      semente: '',
      toque: { x: 0, y: 0, instante: performance.timeOrigin + performance.now() },
      mundo: bits.map((b) => b.valor),
    });
    setSemente(sortearSemente(gerador));
    setQuerSorteada(false);
  }, [versao, querSorteada, reserva]);

  return {
    semente,
    gerando: querSorteada,
    escrever(texto: string) {
      setQuerSorteada(false);
      setSemente(normalizarSemente(texto));
    },
    sortearOutra() {
      setSemente('');
      setQuerSorteada(true);
    },
  };
}
