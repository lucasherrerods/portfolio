import { Check, Copy, FolderGit2, BriefcaseBusiness, Mail } from 'lucide-react'
import { useState } from 'react'
import { Botao, Revelar, Secao, perfil } from '../../shared'

export function Contato() {
  const [copiado, setCopiado] = useState(false)

  async function copiar() {
    try {
      await navigator.clipboard.writeText(perfil.email)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      // Sem acesso à área de transferência, o link de e-mail continua ao lado.
    }
  }

  const info = [
    ['Local', perfil.local],
    ['Fuso', perfil.fuso],
    ['Modelo', 'Remoto ou híbrido'],
  ]

  return (
    <Secao id="contato" rotulo="Contato" titulo="Bora construir algo juntos?">
      <Revelar>
        <div className="grid gap-12 rounded-3xl border border-borda bg-superficie p-8 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {perfil.disponivel && (
              <p className="inline-flex items-center gap-2 text-sm font-medium">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-disponivel opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-disponivel" />
                </span>
                Disponível para novas oportunidades
              </p>
            )}
            <p className="mt-4 max-w-[60ch] text-lg text-texto-suave">
              Respondo rápido por e-mail ou LinkedIn. Conta o que você precisa e eu volto com uma ideia de caminho.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              {perfil.email && (
                <>
                  <Botao href={`mailto:${perfil.email}`} icone={<Mail />}>Mandar e-mail</Botao>
                  <button onClick={copiar} className="inline-flex items-center gap-2 rounded-full border border-borda px-6 py-3 font-medium hover:border-texto-suave">
                    {copiado ? <Check className="size-4 opacity-70" aria-hidden /> : <Copy className="size-4 opacity-70" aria-hidden />}
                    <span aria-live="polite">{copiado ? 'Copiado' : 'Copiar e-mail'}</span>
                  </button>
                </>
              )}
              {perfil.linkedin && (
                <Botao href={perfil.linkedin} target="_blank" rel="noreferrer" variante="secundario" icone={<BriefcaseBusiness />}>LinkedIn</Botao>
              )}
              <Botao href={perfil.github} target="_blank" rel="noreferrer" variante="secundario" icone={<FolderGit2 />}>GitHub</Botao>
            </div>
          </div>
          <dl className="grid content-start gap-6 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {info.map(([rotulo, valor]) => (
              <div key={rotulo}>
                <dt className="text-sm uppercase tracking-wider text-texto-suave">{rotulo}</dt>
                <dd className="mt-1 font-medium">{valor}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Revelar>
    </Secao>
  )
}
