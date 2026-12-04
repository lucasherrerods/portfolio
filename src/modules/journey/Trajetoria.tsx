import { Revelar, Secao } from '../../shared'
import { trajetoria } from './dados'

export function Trajetoria() {
  return (
    <Secao id="trajetoria" rotulo="Trajetória" titulo="Experiência e formação">
      <ol className="max-w-3xl border-l border-borda">
        {trajetoria.map((item, i) => (
          <li key={item.titulo} className="relative pb-12 pl-8 last:pb-0">
            <span aria-hidden className="absolute -left-[5px] top-2 size-[9px] rounded-full bg-primaria" />
            <Revelar atraso={i * 0.05}>
              <p className="text-sm text-texto-suave">{item.periodo} · {item.lugar}</p>
              <h3 className="mt-1 font-display text-xl font-semibold tracking-tight">{item.titulo}</h3>
              <p className="mt-2 max-w-[60ch] text-texto-suave">{item.texto}</p>
            </Revelar>
          </li>
        ))}
      </ol>
    </Secao>
  )
}
