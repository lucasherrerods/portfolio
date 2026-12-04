type Props = {
  inicio: string
  destaque: string
  tom?: 'base' | 'faixa'
  quebra?: boolean
  como?: 'h1' | 'h2'
  id?: string
  className?: string
}

// Título em duas cores: a segunda parte leva a cor de destaque.
export function TituloDuplo({ inicio, destaque, tom = 'base', quebra, como: Tag = 'h2', id, className = '' }: Props) {
  const cor = tom === 'faixa' ? 'text-faixa-suave' : 'text-primaria'
  return (
    <Tag id={id} className={`font-display font-bold leading-[1.05] tracking-tight ${className}`}>
      {inicio}
      {quebra ? <br /> : ' '}
      <span className={cor}>{destaque}</span>
    </Tag>
  )
}
