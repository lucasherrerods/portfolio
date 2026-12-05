import { useTranslation } from 'react-i18next'
import { Container, Pilula, Revelar, Selecionar } from '../../shared'
import { CartaoDeProjeto } from './CartaoDeProjeto'
import { grupos, projetos } from './dados'
import { filtrarProjetos } from './filtrarProjetos'

// Um projeto aparece só no primeiro grupo em que entra, para não repetir cartão.
function semRepetir() {
  const vistos = new Set<string>()
  return grupos.map((g) => {
    const lista = filtrarProjetos(projetos, g.id).filter((p) => !vistos.has(p.slug))
    lista.forEach((p) => vistos.add(p.slug))
    return { ...g, lista }
  })
}

export function Projetos() {
  const { t } = useTranslation()
  return (
    <section id="projetos" aria-label={t('projetos.rotulo')} className="py-24">
      <Container className="space-y-24">
        {semRepetir().map((g, i) => (
          <div key={g.id} className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Revelar>
              <header className="lg:sticky lg:top-24">
                <Pilula>{String(i + 1).padStart(2, '0')} · {t(`projetos.grupos.${g.id}.nome`)}</Pilula>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight">{t(`projetos.grupos.${g.id}.titulo`)}</h2>
                <p className="mt-2 max-w-[40ch] text-texto-suave">{t(`projetos.grupos.${g.id}.descricao`)}</p>
              </header>
              </Revelar>
            </div>
            <ul className={`grid gap-6 lg:col-span-8 ${i === 0 ? '' : 'md:grid-cols-2'}`}>
              {g.lista.map((p, j) => (
                <li key={p.slug}>
                  <Selecionar indice={i + j} atraso={j * 0.2} className="h-full">
                    <CartaoDeProjeto projeto={p} grande={i === 0} />
                  </Selecionar>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
    </section>
  )
}
