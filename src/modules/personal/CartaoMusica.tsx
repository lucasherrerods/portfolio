import { useTranslation } from 'react-i18next'
import { Music } from 'lucide-react'
import { motion } from 'motion/react'
import { instrumentos } from './dados'

// Alturas das barras do equalizador, em %, para cada quadro da animação.
const barras = [
  [40, 90, 55, 75],
  [70, 35, 95, 50],
  [55, 80, 40, 90],
  [85, 50, 70, 35],
  [30, 70, 60, 80],
]

export function CartaoMusica() {
  const { t } = useTranslation()
  return (
    <div className="rounded-3xl border border-borda bg-superficie p-6 sm:p-8">
      <div className="flex items-center gap-4">
        <span className="grid size-12 place-items-center rounded-2xl bg-primaria-suave text-primaria">
          <Music className="size-6" aria-hidden />
        </span>
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-texto-suave">{t('pessoal.musica.tocandoAgora')}</p>
          <h3 className="font-display text-xl font-bold">{t('pessoal.musica.ensaio')}</h3>
        </div>
        <div aria-hidden className="flex h-8 items-end gap-1">
          {barras.map((alturas, i) => (
            <motion.span
              key={i}
              className="w-1.5 rounded-full bg-primaria"
              initial={{ height: `${alturas[0]}%` }}
              animate={{ height: alturas.map((a) => `${a}%`) }}
              transition={{ duration: 1.2, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: i * 0.1 }}
            />
          ))}
        </div>
      </div>

      <ul className="mt-8 divide-y divide-borda border-y border-borda">
        {instrumentos.map((i) => (
          <li key={i.id} className="flex items-center justify-between gap-4 py-4">
            <span className="font-medium">{t(`pessoal.musica.instrumentos.${i.id}.nome`)}</span>
            <span className={`inline-flex items-center gap-2 text-sm ${i.ativo ? 'text-disponivel' : 'text-texto-suave'}`}>
              <span className={`size-2 rounded-full ${i.ativo ? 'bg-disponivel' : 'bg-cursor-3'}`} aria-hidden />
              {t(`pessoal.musica.instrumentos.${i.id}.estado`)}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6" aria-hidden>
        <div className="h-1 overflow-hidden rounded-full bg-borda">
          <motion.div
            className="h-full rounded-full bg-primaria"
            initial={{ width: '8%' }}
            animate={{ width: '92%' }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          />
        </div>
        <div className="mt-2 flex justify-between font-mono text-xs text-texto-suave">
          <span>{t('pessoal.musica.doZero')}</span>
          <span>∞</span>
        </div>
      </div>
    </div>
  )
}
