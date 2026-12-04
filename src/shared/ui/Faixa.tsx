// Fita inclinada de palavras rolando, entre duas seções.
export function Faixa({ palavras }: { palavras: string[] }) {
  const sequencia = [...palavras, ...palavras]
  return (
    <div aria-hidden className="relative z-10 -my-6 -rotate-2 overflow-hidden bg-primaria-suave py-4">
      <ul className="flex w-max gap-8 whitespace-nowrap font-display text-2xl font-semibold text-texto motion-safe:animate-[rolar_40s_linear_infinite]">
        {sequencia.map((p, i) => (
          <li key={i} className="flex items-center gap-8">
            {p}
            <span className="text-primaria">✦</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
