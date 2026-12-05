import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react'
import { useState } from 'react'
import { Botao, Container, Revelar, Selecionar, TituloDuplo, perfil } from '../../shared'

export function Contato() {
  const { t } = useTranslation()
  const [copiado, setCopiado] = useState(false)

  async function copiar() {
    try {
      await navigator.clipboard.writeText(perfil.email)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      // Sem acesso à área de transferência, o botão de e-mail continua ao lado.
    }
  }

  const info = [
    [t('contato.onde'), t('perfil.local')],
    [t('contato.fuso'), t('perfil.fuso')],
    [t('contato.modelo'), t('perfil.modelo')],
  ]

  return (
    <section id="contato" aria-labelledby="contato-titulo" className="relative overflow-hidden bg-faixa py-24 text-faixa-texto">
      <div aria-hidden className="absolute -right-32 top-1/2 size-[32rem] -translate-y-1/2 rounded-full border border-faixa-borda" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-12">
        <Revelar className="lg:col-span-6">
          <div>
            <div className="flex items-center gap-4">
              <img src={perfil.foto} alt="" className="size-16 rounded-full border-2 border-faixa-suave object-cover" />
              <p className="rounded-2xl rounded-bl-sm bg-faixa-texto px-4 py-2 text-sm font-medium text-faixa-escura">{t('contato.ola')}</p>
            </div>
            <TituloDuplo id="contato-titulo" inicio={t('contato.titulo.0')} destaque={t('contato.titulo.1')} tom="faixa" quebra className="mt-8 text-5xl sm:text-6xl" />
            <p className="mt-6 max-w-[48ch] text-lg text-faixa-apagado">
              {t('contato.texto')}
            </p>
            {perfil.disponivel && (
              <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-faixa-borda px-4 py-2 text-sm">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-faixa-disponivel opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-faixa-disponivel" />
                </span>
                {t('contato.aberto')}
              </p>
            )}
          </div>
        </Revelar>

        <Selecionar indice={3} atraso={0.3} className="lg:col-span-6">
          <div className="rounded-3xl border border-faixa-borda bg-faixa-escura p-6 sm:p-8">
            {perfil.email && (
              <>
                <p className="text-xs font-semibold uppercase tracking-wider text-faixa-apagado">{t('contato.email')}</p>
                <div className="mt-2 flex items-center justify-between gap-4 rounded-2xl bg-faixa-superficie py-2 pl-4 pr-2">
                  <span className="truncate font-medium" title={perfil.email}>{perfil.email}</span>
                  <button onClick={copiar} className="inline-flex items-center gap-2 rounded-xl bg-faixa-suave px-4 py-2 text-sm font-medium text-faixa-escura">
                    {copiado ? <Check className="size-4 opacity-70" aria-hidden /> : <Copy className="size-4 opacity-70" aria-hidden />}
                    <span aria-live="polite">{copiado ? t('contato.copiado') : t('contato.copiar')}</span>
                  </button>
                </div>
              </>
            )}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {perfil.email && <Botao variante="claro" href={`mailto:${perfil.email}`}>{t('contato.mandarEmail')}</Botao>}
              {perfil.linkedin && (
                <Botao variante="claro-contorno" href={perfil.linkedin} target="_blank" rel="noreferrer" icone={<ArrowUpRight />}>LinkedIn</Botao>
              )}
              <Botao variante={perfil.email ? 'claro-contorno' : 'claro'} href={perfil.github} target="_blank" rel="noreferrer" icone={<ArrowUpRight />}>GitHub</Botao>
              {perfil.curriculo && (
                <Botao variante="claro-contorno" href={perfil.curriculo} download icone={<Download />}>{t('contato.baixarCv')}</Botao>
              )}
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-6">
              {info.map(([rotulo, valor]) => (
                <div key={rotulo}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-faixa-apagado">{rotulo}</dt>
                  <dd className="mt-1 text-sm font-medium">{valor}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Selecionar>
      </Container>
    </section>
  )
}
