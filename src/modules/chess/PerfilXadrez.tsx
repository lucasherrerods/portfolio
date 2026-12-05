import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Botao, IconeDaTech, perfil } from '../../shared'
import { resumirRatings, type Ratings } from './ratings'

// Card do Chess.com em "Fora do código". O rating vem ao vivo da API pública; se ela falhar, sobra o link.
export function PerfilXadrez() {
  const { t } = useTranslation()
  const [ratings, setRatings] = useState<Ratings | null>(null)
  const [falhou, setFalhou] = useState(false)

  useEffect(() => {
    const controle = new AbortController()
    fetch(`https://api.chess.com/pub/player/${perfil.xadrez.usuario}/stats`, { signal: controle.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((json) => setRatings(resumirRatings(json)))
      .catch((e) => {
        if (e.name !== 'AbortError') setFalhou(true)
      })
    return () => controle.abort()
  }, [])

  const numeros = ratings
    ? [
        ...ratings.modos.map((m) => ({ rotulo: t(`xadrez.modos.${m.nome}`), valor: m.atual, nota: m.melhor > m.atual ? t('xadrez.melhor', { valor: m.melhor }) : t('xadrez.recorde') })),
        ...(ratings.taticas ? [{ rotulo: t('xadrez.taticas'), valor: ratings.taticas, nota: t('xadrez.recorde') }] : []),
      ]
    : []

  return (
    <div className="rounded-3xl border border-borda bg-superficie p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="grid size-12 place-items-center rounded-2xl bg-primaria-suave text-primaria">
            <IconeDaTech nome="Chess.com" className="size-6" />
          </span>
          <div>
            <h3 className="font-display text-xl font-bold">{t('xadrez.titulo')}</h3>
            <p className="text-sm text-texto-suave">{t('xadrez.noChess', { usuario: perfil.xadrez.usuario })}</p>
          </div>
        </div>
        <Botao variante="contorno" href={perfil.xadrez.url} target="_blank" rel="noreferrer" icone={<ArrowUpRight />}>
          {t('xadrez.desafie')}
        </Botao>
      </div>

      {!falhou && (
        <>
          <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3" aria-busy={!ratings}>
            {(ratings ? numeros : [null, null, null]).map((n, i) => (
              <div key={n?.rotulo ?? i}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-texto-suave">{n?.rotulo ?? '…'}</dt>
                <dd className="mt-1 font-display text-3xl font-bold tabular-nums">{n ? n.valor : '—'}</dd>
                <dd className="text-sm text-texto-suave">{n?.nota ?? ' '}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
    </div>
  )
}
