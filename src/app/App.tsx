import { Sobre } from '../modules/about'
import { Contato } from '../modules/contact'
import { ForaDoCodigo } from '../modules/extras'
import { Hero } from '../modules/hero'
import { Abertura } from '../modules/intro'
import { Trajetoria } from '../modules/journey'
import { BarraDeBuild, Cabecalho, CursorFoco, Rodape } from '../modules/layout'
import { ComoTrabalho } from '../modules/process'
import { Projetos } from '../modules/projects'
import { Faixa } from '../shared'
import { palavras } from './palavras'

export function App() {
  return (
    <>
      <Abertura />
      <Cabecalho />
      <main>
        <Hero />
        <Projetos />
        <ComoTrabalho />
        <Sobre />
        <Trajetoria />
        <ForaDoCodigo />
        <Faixa palavras={palavras} />
        <Contato />
      </main>
      <Rodape />
      <BarraDeBuild />
      <CursorFoco />
    </>
  )
}
