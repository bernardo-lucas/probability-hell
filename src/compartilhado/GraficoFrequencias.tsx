import { frequencia, type Estatistica } from '../nucleo/estatistica.ts';
import type { Resultado } from '../nucleo/tipos.ts';
import { porcento } from './formato.ts';

interface Props {
  resultados: Resultado[];
  estatistica: Estatistica;
}

export function GraficoFrequencias({ resultados, estatistica }: Props) {
  const maior = Math.max(
    ...resultados.map((r) => Math.max(r.probabilidade, frequencia(estatistica, r.id))),
  );
  const teto = Math.min(1, Math.ceil(maior * 1.25 * 10) / 10);

  return (
    <div className="grafico">
      <div className="legenda">
        <span><i className="chave chave--barra" /> Observado</span>
        <span><i className="chave chave--marca" /> Esperado</span>
      </div>
      <table>
        <thead>
          <tr>
            <th scope="col">Resultado</th>
            <th scope="col" className="trilho"><span className="so-leitor">Gráfico</span></th>
            <th scope="col">Vezes</th>
            <th scope="col">Freq.</th>
          </tr>
        </thead>
        <tbody>
          {resultados.map((r) => {
            const f = frequencia(estatistica, r.id);
            const vezes = estatistica.contagens[r.id];
            const dica = `${r.rotulo}: ${vezes} vez(es), observado ${porcento(f)}, esperado ${porcento(r.probabilidade)}`;
            return (
              <tr key={r.id} title={dica}>
                <th scope="row">{r.rotulo}</th>
                <td className="trilho" aria-hidden="true">
                  <div className="area">
                    <div className="barra" style={{ width: `${(f / teto) * 100}%` }} />
                    <div className="marca" style={{ left: `${(r.probabilidade / teto) * 100}%` }} />
                  </div>
                </td>
                <td>{vezes}</td>
                <td>{porcento(f)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="nota">
        Total: {estatistica.total} jogada(s). A escala das barras vai de 0 a {Math.round(teto * 100)}%.
        Esperado por resultado: {porcento(resultados[0].probabilidade)}.
      </p>
    </div>
  );
}
