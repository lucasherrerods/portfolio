import { useTranslation } from 'react-i18next'
import type { Projeto } from './tipos'

// Sem imagem, a capa vira um cartaz com a chamada do projeto.
export function Capa({ projeto, grande }: { projeto: Projeto; grande?: boolean }) {
  const { t } = useTranslation()
  if (projeto.imagem) {
    return <img src={projeto.imagem} alt="" loading="lazy" className="aspect-[16/9] w-full rounded-2xl object-cover" />
  }
  return (
    <div className="relative flex aspect-[16/9] flex-col justify-between overflow-hidden rounded-2xl bg-faixa p-6 text-faixa-texto sm:p-8">
      <div aria-hidden className="absolute -right-16 -top-16 size-64 rounded-full bg-faixa-superficie" />
      <p className="relative flex items-center gap-2 font-display font-semibold">
        <span className="size-2 rounded-full bg-faixa-disponivel" /> {projeto.nome}
      </p>
      <p className={`relative max-w-[16ch] font-display font-bold leading-tight tracking-tight ${grande ? 'text-4xl sm:text-5xl' : 'text-3xl'}`}>
        {t(`projetos.itens.${projeto.slug}.chamada`)}
      </p>
      <p className="relative text-sm text-faixa-apagado">{projeto.stack.slice(0, 3).join(' · ')}</p>
    </div>
  )
}
