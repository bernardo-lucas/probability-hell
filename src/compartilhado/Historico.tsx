import type { Resultado } from '../nucleo/tipos.ts';

export function Historico({ resultados, itens }: { resultados: Resultado[]; itens: string[] }) {
  const rotulo = (id: string) => resultados.find((r) => r.id === id)?.rotulo ?? id;
  return (
    <section>
      <h2>Últimas 20 jogadas</h2>
      {itens.length === 0 ? (
        <p className="nota">Nenhuma jogada ainda.</p>
      ) : (
        <ol className="historico" aria-label="Da mais recente para a mais antiga">
          {itens.map((id, i) => (
            <li key={i}>{rotulo(id)}</li>
          ))}
        </ol>
      )}
    </section>
  );
}
