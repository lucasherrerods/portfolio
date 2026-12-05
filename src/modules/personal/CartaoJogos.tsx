import { useTranslation } from 'react-i18next'
import { Gamepad2 } from 'lucide-react'
import { jogos } from './dados'

export function CartaoJogos() {
  const { t } = useTranslation()
  return (
    <div className="rounded-3xl border border-borda bg-superficie p-6 sm:p-8">
      <div className="flex items-center gap-4">
        <span className="grid size-12 place-items-center rounded-2xl bg-primaria-suave text-primaria">
          <Gamepad2 className="size-6" aria-hidden />
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-texto-suave">{t('pessoal.jogos.favoritos')}</p>
          <h3 className="font-display text-xl font-bold">{t('pessoal.jogos.maisJoguei')}</h3>
        </div>
      </div>

      <ul className="mt-8 grid grid-cols-3 gap-4">
        {jogos.map((j) => (
          <li key={j.nome}>
            <figure className="group">
              <div className="aspect-[3/4] overflow-hidden rounded-2xl border border-borda bg-primaria-suave">
                {j.capa ? (
                  <img src={j.capa} alt={t('pessoal.jogos.capa', { jogo: j.nome })} loading="lazy" className="size-full object-cover transition-transform duration-300 group-hover:scale-105" />
                ) : (
                  <div className="grid size-full place-items-center p-3 text-center font-display font-bold text-primaria">{j.nome}</div>
                )}
              </div>
              <figcaption className="mt-2 text-sm font-medium">{j.nome}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  )
}
