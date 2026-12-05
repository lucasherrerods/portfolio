import { IconeDaTech, Pilula, Revelar, Secao, perfil } from '../../shared'
import { Tabuleiro } from '../chess'
import { habilidades, paragrafos, praticas } from './dados'

export function Sobre() {
  return (
    <Secao id="sobre" titulo={['Do suporte ao', 'código']}>
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Revelar>
            <figure className="mx-auto max-w-xs -rotate-3 rounded-2xl border border-borda bg-superficie p-3 pb-4">
              <img src={perfil.fotoCasual} alt={`Foto de ${perfil.nomeCompleto}`} className="aspect-square w-full rounded-xl object-cover" />
              <figcaption className="mt-3 text-center text-sm text-texto-suave">pensando no próximo lance</figcaption>
            </figure>
            <div className="mt-12 space-y-4 text-texto-suave">
              {paragrafos.map((p) => <p key={p}>{p}</p>)}
            </div>
          </Revelar>
        </div>
        <div className="lg:col-span-8">
          <Revelar>
            <ul className="relative grid grid-cols-2 border-l border-t border-borda sm:grid-cols-4">
              {habilidades.map((h) => (
                <li key={h.nome} className="group relative flex items-center justify-center gap-3 border-b border-r border-borda px-3 py-5 text-sm font-medium transition-colors hover:bg-superficie">
                  <IconeDaTech nome={h.nome} className="size-5 shrink-0 text-texto-suave transition-colors group-hover:text-primaria" />
                  {h.nome}
                  <span aria-hidden className="absolute -bottom-[7px] -right-[4px] text-xs leading-none text-texto-suave">+</span>
                </li>
              ))}
            </ul>
          </Revelar>
          <ul className="mt-8 flex flex-wrap gap-2">
            {praticas.map((p) => <li key={p}><Pilula>{p}</Pilula></li>)}
          </ul>
          <Revelar className="mt-16 flex justify-center lg:justify-start">
            <Tabuleiro />
          </Revelar>
        </div>
      </div>
    </Secao>
  )
}
