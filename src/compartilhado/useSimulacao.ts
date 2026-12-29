import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { estatisticaVazia, registrar } from '../nucleo/estatistica.ts';
import { BITS_DO_MUNDO, criarGerador, type Toque } from '../nucleo/gerador.ts';
import type { Reserva } from '../nucleo/reserva.ts';
import { sortearSemente } from '../nucleo/semente.ts';
import type { ObjetoDeProbabilidade } from '../nucleo/tipos.ts';

interface Pedido {
  quantidade: number;
  /** Capturados no clique, antes de qualquer sorteio. */
  semente: string;
  toque: Toque;
}

export interface Receita {
  semente: string;
  toque: Toque;
  /** Título de uma das edições que entraram na mistura. */
  edicao: string;
}

export function useSimulacao(objeto: ObjetoDeProbabilidade, reserva: Reserva) {
  const vazia = () => estatisticaVazia(objeto.resultados.map((r) => r.id));
  const [estatistica, setEstatistica] = useState(vazia);
  const [resultado, setResultado] = useState<string | null>(null);
  const [receita, setReceita] = useState<Receita | null>(null);
  const [jogando, setJogando] = useState(false);
  const [esperando, setEsperando] = useState(false);
  const pedido = useRef<Pedido | null>(null);
  const relogio = useRef<number | undefined>(undefined);
  const versao = useSyncExternalStore(reserva.assinar, reserva.obterVersao);

  /** Sorteia assim que houver bits do mundo suficientes. */
  function avancar() {
    const p = pedido.current;
    if (!p) return;
    // Sai do pedido antes de retirar, porque retirar avisa os ouvintes.
    const bits = reserva.retirar(BITS_DO_MUNDO);
    if (!bits) {
      setEsperando(true);
      return;
    }
    pedido.current = null;
    setEsperando(false);

    const mundo = bits.map((b) => b.valor);
    // Campo em branco no clique: a semente sai do toque e das edições.
    const semente = p.semente || sortearSemente(criarGerador({ semente: '', toque: p.toque, mundo }));
    const gerador = criarGerador({ semente, toque: p.toque, mundo });
    const ids = Array.from({ length: p.quantidade }, () => objeto.sortear(gerador));
    setResultado(ids[ids.length - 1]);
    setReceita({ semente, toque: p.toque, edicao: bits[bits.length - 1].origem });

    const concluir = () => {
      setEstatistica((e) => registrar(e, ids));
      setJogando(false);
    };
    // Só a jogada única é animada; o resultado já está decidido aqui.
    if (p.quantidade === 1) {
      setJogando(true);
      relogio.current = window.setTimeout(concluir, objeto.duracaoMs);
    } else {
      concluir();
    }
  }

  useEffect(avancar, [versao]);
  useEffect(() => () => window.clearTimeout(relogio.current), []);

  return {
    estatistica,
    resultado,
    receita,
    jogando,
    esperando,
    ocupado: jogando || esperando,
    jogar(quantidade: number, semente: string, toque: Toque) {
      if (pedido.current || jogando) return;
      pedido.current = { quantidade, semente, toque };
      avancar();
    },
    zerar() {
      window.clearTimeout(relogio.current);
      pedido.current = null;
      setEsperando(false);
      setJogando(false);
      setResultado(null);
      setReceita(null);
      setEstatistica(vazia());
    },
  };
}
