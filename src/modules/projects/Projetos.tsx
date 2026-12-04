import { Container, Pilula, Revelar } from '../../shared'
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
  return (
    <section id="projetos" aria-label="Projetos" className="py-24">
      <Container className="space-y-24">
        {semRepetir().map((g, i) => (
          <div key={g.id} className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <header className="lg:sticky lg:top-24">
                <Pilula>{String(i + 1).padStart(2, '0')} · {g.nome}</Pilula>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight">{g.titulo}</h2>
                <p className="mt-2 max-w-[40ch] text-texto-suave">{g.descricao}</p>
              </header>
            </div>
            <ul className={`grid gap-6 lg:col-span-8 ${i === 0 ? '' : 'md:grid-cols-2'}`}>
              {g.lista.map((p, j) => (
                <li key={p.slug}>
                  <Revelar atraso={j * 0.05}>
                    <CartaoDeProjeto projeto={p} grande={i === 0} />
                  </Revelar>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
    </section>
  )
}
