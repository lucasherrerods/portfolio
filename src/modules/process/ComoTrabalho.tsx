import { Secao, Selecionar } from '../../shared'
import { passos } from './dados'

export function ComoTrabalho() {
  return (
    <Secao
      id="processo"
      tom="faixa"
      titulo={['Como eu', 'trabalho']}
      descricao="Do problema ao deploy, com teste em cada etapa."
      acao={
        <p aria-hidden className="rotate-2 rounded-lg bg-faixa-texto px-6 py-4 font-mono text-sm text-faixa-escura">
          entender → testar → construir → <mark className="bg-faixa-suave px-1 text-faixa-escura">entregar</mark>
        </p>
      }
    >
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {passos.map((p, i) => (
          <li key={p.numero} className="h-full">
            <Selecionar indice={i} atraso={i * 0.25} className="h-full">
              <div className="relative h-full rounded-2xl border border-faixa-borda bg-faixa-superficie p-6">
                <span aria-hidden className="absolute right-6 top-4 font-display text-4xl font-bold text-faixa-borda">{p.numero}</span>
                <span className="grid size-10 place-items-center rounded-lg bg-faixa-suave text-faixa-escura">
                  <p.icone className="size-5" aria-hidden />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold">{p.titulo}</h3>
                <p className="mt-2 text-faixa-apagado">{p.texto}</p>
              </div>
            </Selecionar>
          </li>
        ))}
      </ol>
    </Secao>
  )
}
