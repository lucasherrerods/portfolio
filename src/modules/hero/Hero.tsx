import { useTranslation } from 'react-i18next'
import { ArrowDown } from 'lucide-react'
import { motion } from 'motion/react'
import { Botao, Container, Pilula, TituloDuplo, perfil } from '../../shared'

const flutuar = (atraso: number) => ({
  animate: { y: [0, -8, 0] },
  transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' as const, delay: atraso },
})

export function Hero() {
  const { t } = useTranslation()
  return (
    <section className="overflow-hidden bg-faixa pb-24 pt-32 text-faixa-texto">
      <Container className="grid items-center gap-16 lg:grid-cols-12">
        <motion.div className="lg:col-span-7" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
          <Pilula tom="faixa">{t('perfil.cargo')} · {t('perfil.local')}</Pilula>
          <TituloDuplo como="h1" inicio={t('hero.saudacao')} destaque={`${perfil.nome}.`} tom="faixa" quebra className="mt-6 text-6xl sm:text-7xl" />
          <p className="mt-4 font-display text-2xl font-semibold">{t('perfil.chamada')}</p>
          <p className="mt-6 flex max-w-[60ch] flex-wrap items-baseline gap-x-3 gap-y-2 text-lg text-faixa-apagado">
            {t('perfil.agora')}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Botao variante="claro" href="#projetos" icone={<ArrowDown />}>{t('hero.verProjetos')}</Botao>
            <Botao variante="claro-contorno" href="#contato">{t('hero.falarComigo')}</Botao>
          </div>
        </motion.div>

        <motion.div
          aria-hidden
          className="relative mx-auto aspect-square w-full max-w-md lg:col-span-5"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <div className="absolute inset-[8%] rounded-full bg-faixa-superficie" />
          <div className="absolute inset-[22%] overflow-hidden rounded-full border-4 border-faixa-borda">
            <img src={perfil.foto} alt="" className="size-full object-cover" />
          </div>

          <motion.div {...flutuar(1)} className="absolute bottom-[10%] left-0 rounded-2xl border border-faixa-borda bg-faixa-escura p-4 font-mono text-sm">
            <p className="text-faixa-apagado">$ dotnet build</p>
            <p className="mt-1 text-faixa-disponivel">✓ Build succeeded</p>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
