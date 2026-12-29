import { useEffect, useState, useSyncExternalStore } from 'react';
import { lerEdicao } from '../nucleo/evento.ts';
import type { Reserva } from '../nucleo/reserva.ts';

const URL_FLUXO = 'https://stream.wikimedia.org/v2/stream/recentchange';

export type EstadoFluxo = 'conectando' | 'coletando' | 'cheia' | 'pausado' | 'erro';

/**
 * Liga o fluxo de edições só quando é preciso: ele consome internet, então
 * fecha com a reserva cheia ou a aba escondida e reabre quando ela baixa.
 */
export function useFluxoDeEdicoes(reserva: Reserva): EstadoFluxo {
  useSyncExternalStore(reserva.assinar, reserva.obterVersao);
  const [visivel, setVisivel] = useState(!document.hidden);
  const [precisa, setPrecisa] = useState(true);
  const [conexao, setConexao] = useState<'conectando' | 'coletando' | 'erro'>('conectando');

  if (precisa && reserva.tamanho >= reserva.capacidade) setPrecisa(false);
  if (!precisa && reserva.tamanho < reserva.capacidade * 0.6) setPrecisa(true);

  useEffect(() => {
    const aoMudar = () => setVisivel(!document.hidden);
    document.addEventListener('visibilitychange', aoMudar);
    // Reforços para quando o aviso de visibilidade se perde.
    window.addEventListener('focus', aoMudar);
    window.addEventListener('pointerdown', aoMudar);
    aoMudar();
    return () => {
      document.removeEventListener('visibilitychange', aoMudar);
      window.removeEventListener('focus', aoMudar);
      window.removeEventListener('pointerdown', aoMudar);
    };
  }, []);

  const ligado = visivel && precisa;

  useEffect(() => {
    if (!ligado) return;
    setConexao('conectando');
    const fonte = new EventSource(URL_FLUXO);
    fonte.onmessage = (m) => {
      const edicao = lerEdicao(m.data);
      if (!edicao) return;
      setConexao('coletando');
      reserva.alimentar(edicao, performance.timeOrigin + performance.now());
    };
    // O EventSource tenta reconectar sozinho.
    fonte.onerror = () => setConexao('erro');
    return () => fonte.close();
  }, [ligado, reserva]);

  if (!precisa) return 'cheia';
  if (!visivel) return 'pausado';
  return conexao;
}
