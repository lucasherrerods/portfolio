import { Revelar, Secao, perfil } from '../../shared'
import { habilidades, modoDeTrabalho } from './dados'

export function Sobre() {
  return (
    <Secao id="sobre" rotulo="Sobre" titulo="Código com cuidado de produto">
      <div className="grid gap-12 lg:grid-cols-12">
        <Revelar>
          <div className="max-w-[60ch] space-y-4 text-lg text-texto-suave lg:col-span-6">
            <p>{perfil.resumo}</p>
            <p>Gosto de projetos que resolvem um problema real meu, como organizar as finanças do mês ou jogar com os amigos usando o celular como guitarra.</p>
          </div>
        </Revelar>
        <dl className="grid gap-8 sm:grid-cols-2 lg:col-span-6">
          {habilidades.map((h, i) => (
            <Revelar key={h.grupo} atraso={i * 0.05}>
              <dt className="text-sm font-medium uppercase tracking-wider text-texto-suave">{h.grupo}</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {h.itens.map((item) => (
                  <span key={item} className="rounded-full border border-borda px-3 py-1 text-sm">{item}</span>
                ))}
              </dd>
            </Revelar>
          ))}
        </dl>
      </div>

      <h3 className="mt-24 font-display text-2xl font-semibold tracking-tight">Como eu trabalho</h3>
      <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {modoDeTrabalho.map((passo, i) => (
          <li key={passo.numero}>
            <Revelar atraso={i * 0.08}>
              <div className="h-full rounded-2xl border border-borda bg-superficie p-6">
                <span className="font-display text-sm text-primaria">{passo.numero}</span>
                <p className="mt-2 font-display text-lg font-semibold">{passo.titulo}</p>
                <p className="mt-2 text-texto-suave">{passo.texto}</p>
              </div>
            </Revelar>
          </li>
        ))}
      </ol>
    </Secao>
  )
}
