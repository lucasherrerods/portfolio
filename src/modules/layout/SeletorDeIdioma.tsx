import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { idiomas } from '../../shared'

// PT | EN ao lado do botão de tema. O idioma vale só nesta visita: o localStorage guarda só o tema.
export function SeletorDeIdioma() {
  const { t, i18n } = useTranslation()
  const atual = i18n.resolvedLanguage
  return (
    <div role="group" aria-label={t('cabecalho.idioma')} className="flex items-center rounded-full border border-faixa-borda p-0.5 text-xs font-semibold">
      {idiomas.map((idioma) => {
        const ativo = idioma === atual
        return (
          <button
            key={idioma}
            type="button"
            lang={idioma}
            aria-pressed={ativo}
            onClick={() => void i18n.changeLanguage(idioma)}
            className={`relative rounded-full px-2.5 py-1 uppercase transition-colors ${
              ativo ? 'text-faixa-escura' : 'text-faixa-apagado hover:text-faixa-texto'
            }`}
          >
            {/* O fundo claro desliza de um idioma para o outro. */}
            {ativo && <motion.span layoutId="idioma-ativo" className="absolute inset-0 rounded-full bg-faixa-texto" transition={{ type: 'spring', stiffness: 500, damping: 35 }} />}
            <span className="relative">{idioma}</span>
          </button>
        )
      })}
    </div>
  )
}
