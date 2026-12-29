import { BITS_DO_MUNDO } from '../nucleo/gerador.ts';
import type { Reserva } from '../nucleo/reserva.ts';
import type { ObjetoDeProbabilidade } from '../nucleo/tipos.ts';
import { GraficoFrequencias } from './GraficoFrequencias.tsx';
import { Historico } from './Historico.tsx';
import { lerToque } from './toque.ts';
import { useSimulacao } from './useSimulacao.ts';

interface Props {
  objeto: ObjetoDeProbabilidade;
  reserva: Reserva;
  semente: string;
}

export function PainelDeJogo({ objeto, reserva, semente }: Props) {
  const s = useSimulacao(objeto, reserva);
  const { Animacao } = objeto;
  const rotulo = objeto.resultados.find((r) => r.id === s.resultado)?.rotulo;

  return (
    <div className="painel">
      <section className="cartao">
        <div className="palco">
          <Animacao resultado={s.resultado} jogando={s.jogando} />
        </div>
        <p className="resultado" role="status">
          {s.esperando
            ? `Esperando edições… ${Math.min(reserva.tamanho, BITS_DO_MUNDO)} de ${BITS_DO_MUNDO} bits`
            : s.jogando
              ? 'Jogando…'
              : rotulo
                ? `Última: ${rotulo}`
                : 'Jogue para começar'}
        </p>
        <div className="botoes">
          {[1, 10, 100].map((n) => (
            <button key={n} onClick={(e) => s.jogar(n, semente, lerToque(e))} disabled={s.ocupado}>
              Jogar {n}×
            </button>
          ))}
          <button className="secundario" onClick={s.zerar}>Zerar</button>
        </div>
        {!s.ocupado && s.receita && (
          <dl className="receita">
            <dt>Semente</dt>
            <dd>{s.receita.semente}</dd>
            <dt>Seu toque</dt>
            <dd>
              {s.receita.toque.x || s.receita.toque.y
                ? `x ${Math.round(s.receita.toque.x)}, y ${Math.round(s.receita.toque.y)}`
                : 'teclado'}
              , às {new Date(s.receita.toque.instante).toLocaleTimeString('pt-BR')}
            </dd>
            <dt>O mundo</dt>
            <dd>{BITS_DO_MUNDO} edições, como “{s.receita.edicao}”</dd>
          </dl>
        )}
      </section>

      <section className="cartao">
        <h2>Observado x esperado</h2>
        <GraficoFrequencias resultados={objeto.resultados} estatistica={s.estatistica} />
        <Historico resultados={objeto.resultados} itens={s.estatistica.historico} />
      </section>
    </div>
  );
}
