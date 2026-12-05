import { useTranslation } from 'react-i18next'
import { Revelar, Secao } from '../../shared'
import { Check } from 'lucide-react'
import { type Cargo, type Curso, formacao, trajetoria } from './dados'
import { progressoDoCurso } from './progresso'

export function Trajetoria() {
  const { t } = useTranslation()
  return (
    <Secao id="trajetoria" titulo={t('trajetoria.titulo', { returnObjects: true }) as [string, string]} descricao={t('trajetoria.descricao')}>
      <div className="grid gap-16 lg:grid-cols-12">
        <ol className="border-l border-borda lg:col-span-7">
          {trajetoria.map((empresa, i) => (
            <li key={empresa.lugar} className="relative pb-12 pl-8 last:pb-0">
              <span aria-hidden className="absolute -left-[5px] top-2 size-[9px] rounded-full bg-primaria" />
              <Revelar atraso={i * 0.05}>
                <p className="text-sm font-medium uppercase tracking-wider text-primaria">{empresa.lugar}</p>
                <div className="mt-2 space-y-6">
                  {(t(`trajetoria.empresas.${empresa.id}`, { returnObjects: true }) as Cargo[]).map((c) => (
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
          <h3 className="font-display text-xl font-bold">{t('trajetoria.formacao')}</h3>
          <ul className="mt-6 space-y-4">
            {formacao.map((c, i) => (
              <li key={c.id}>
                <Revelar atraso={i * 0.08}>
                  <CartaoDeCurso curso={c} />
                </Revelar>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Secao>
  )
}

function CartaoDeCurso({ curso }: { curso: Curso }) {
  const { t } = useTranslation()
  const nome = t(`trajetoria.cursos.${curso.id}.nome`)
  const progresso = progressoDoCurso(curso.inicio, curso.fim, new Date())
  return (
    <article className="rounded-3xl border border-borda bg-superficie p-6 transition hover:border-primaria">
      <div className="flex items-start gap-4">
        <img src={curso.logo} alt={t('trajetoria.logo', { lugar: curso.lugar })} className="size-14 shrink-0 rounded-2xl object-cover" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-primaria">{t(`trajetoria.cursos.${curso.id}.tipo`)}</p>
            {curso.cursando ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-borda px-2.5 py-0.5 text-xs text-disponivel">
                <span className="size-1.5 animate-pulse rounded-full bg-disponivel" aria-hidden /> {t('trajetoria.cursando')}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full border border-borda px-2.5 py-0.5 text-xs text-texto-suave">
                <Check className="size-3" aria-hidden /> {t('trajetoria.concluido')}
              </span>
            )}
          </div>
          <h4 className="mt-1 font-display text-lg font-bold leading-tight tracking-tight">{nome}</h4>
          <p className="text-sm text-texto-suave">{curso.lugar}</p>
        </div>
      </div>
      <div className="mt-5">
        <div
          role="progressbar"
          aria-label={t('trajetoria.andamento', { curso: nome })}
          aria-valuenow={Math.round(progresso * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-1.5 overflow-hidden rounded-full bg-borda"
        >
          <div className="h-full rounded-full bg-primaria" style={{ width: `${progresso * 100}%` }} />
        </div>
        <div className="mt-2 flex justify-between font-mono text-xs text-texto-suave">
          <span>{curso.inicio}</span>
          {curso.cursando && <span>{Math.round(progresso * 100)}%</span>}
          <span>{curso.fim}</span>
        </div>
      </div>
    </article>
  )
}
