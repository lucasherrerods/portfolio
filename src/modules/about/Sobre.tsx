import { Pilula, Revelar, Secao, perfil } from '../../shared'
import { habilidades, paragrafos } from './dados'

export function Sobre() {
  return (
    <Secao id="sobre" titulo={['Do código ao', 'produto']}>
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Revelar>
            <figure className="mx-auto max-w-xs -rotate-3 rounded-2xl border border-borda bg-superficie p-3 pb-4">
              <img src={perfil.foto} alt={`Foto de ${perfil.nome}`} className="aspect-square w-full rounded-xl object-cover" />
              <figcaption className="mt-3 text-center text-sm text-texto-suave">caçando o próximo bug…</figcaption>
            </figure>
            <div className="mt-12 space-y-4 text-texto-suave">
              {paragrafos.map((p) => <p key={p}>{p}</p>)}
            </div>
          </Revelar>
        </div>
        <dl className="divide-y divide-borda lg:col-span-7">
          {habilidades.map((h, i) => (
            <Revelar key={h.grupo} atraso={i * 0.05}>
              <div className="grid gap-4 py-6 sm:grid-cols-3">
                <dt className="font-display font-semibold">{h.grupo}</dt>
                <dd className="flex flex-wrap gap-2 sm:col-span-2">
                  {h.itens.map((item) => <Pilula key={item}>{item}</Pilula>)}
                </dd>
              </div>
            </Revelar>
          ))}
        </dl>
      </div>
    </Secao>
  )
}
