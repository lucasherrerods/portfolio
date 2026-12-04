import { Revelar, Secao } from '../../shared'
import { formacao, trajetoria } from './dados'

export function Trajetoria() {
  return (
    <Secao id="trajetoria" titulo={['Trajetória e', 'formação']} descricao="Do mais recente para o começo.">
      <div className="grid gap-16 lg:grid-cols-12">
        <ol className="border-l border-borda lg:col-span-7">
          {trajetoria.map((empresa, i) => (
            <li key={empresa.lugar} className="relative pb-12 pl-8 last:pb-0">
              <span aria-hidden className="absolute -left-[5px] top-2 size-[9px] rounded-full bg-primaria" />
              <Revelar atraso={i * 0.05}>
                <p className="text-sm font-medium uppercase tracking-wider text-primaria">{empresa.lugar}</p>
                <div className="mt-2 space-y-6">
                  {empresa.cargos.map((c) => (
                    <div key={c.titulo}>
                      <h3 className="font-display text-xl font-bold tracking-tight">{c.titulo}</h3>
                      <p className="text-sm text-texto-suave">{c.periodo}</p>
                      <p className="mt-2 max-w-[60ch] text-texto-suave">{c.texto}</p>
                    </div>
                  ))}
                </div>
              </Revelar>
            </li>
          ))}
        </ol>
        <div className="lg:col-span-5">
          <h3 className="font-display text-xl font-bold">Formação</h3>
          <ul className="mt-6 space-y-4">
            {formacao.map((c) => (
              <li key={c.nome} className="flex items-center gap-4 rounded-2xl border border-borda bg-superficie p-6">
                <img src={c.logo} alt="" className="size-12 shrink-0 rounded-lg" />
                <div>
                <p className="font-semibold">{c.nome}</p>
                <p className="mt-1 text-sm text-texto-suave">{c.lugar}</p>
                  <p className="text-sm text-texto-suave">{c.ano}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Secao>
  )
}
