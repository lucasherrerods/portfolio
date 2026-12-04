import { Sobre } from '../modules/about'
import { Contato } from '../modules/contact'
import { Hero } from '../modules/hero'
import { Trajetoria } from '../modules/journey'
import { Cabecalho, Rodape } from '../modules/layout'
import { Projetos } from '../modules/projects'
import { Container } from '../shared'

export function App() {
  return (
    <>
      <Cabecalho />
      <main>
        <Container>
          <Hero />
          <Projetos />
          <Sobre />
          <Trajetoria />
          <Contato />
        </Container>
      </main>
      <Rodape />
    </>
  )
}
