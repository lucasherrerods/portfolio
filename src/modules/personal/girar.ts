// Próximo índice do carrossel, dando a volta nas pontas.
export function girar(atual: number, passo: number, total: number) {
  return (((atual + passo) % total) + total) % total
}
