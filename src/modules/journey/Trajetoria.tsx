import { Revelar, Secao } from '../../shared'
import { cursos, trajetoria } from './dados'

export function Trajetoria() {
  return (
    <Secao id="trajetoria" titulo={['Trajetória e', 'formação']} descricao="Do mais recente para o começo.">
      <div className="grid gap-16 lg:grid-cols-12">
        <ol className="border-l border-borda lg:col-span-7">
          {trajetoria.map((item, i) => (
            <li key={item.titulo} className="relative pb-12 pl-8 last:pb-0">
              <span aria-hidden className="absolute -left-[5px] top-2 size-[9px] rounded-full bg-primaria" />
              <Revelar atraso={i * 0.05}>
                <p className="text-sm text-texto-suave">{item.periodo}</p>
                <h3 className="mt-1 font-display text-xl font-bold tracking-tight">{item.titulo}</h3>
                <p className="text-sm font-medium uppercase tracking-wider text-primaria">{item.lugar}</p>
                <p className="mt-2 max-w-[60ch] text-texto-suave">{item.texto}</p>
              </Revelar>
            </li>
          ))}
        </ol>
        <div className="lg:col-span-5">
          <h3 className="font-display text-xl font-bold">Cursos</h3>
          <ul className="mt-6 space-y-4">
            {cursos.map((c) => (
              <li key={c.nome} className="rounded-2xl border border-borda bg-superficie p-6">
                <p className="font-semibold">{c.nome}</p>
                <p className="mt-1 text-sm text-texto-suave">{c.lugar} · {c.ano}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Secao>
  )
}
