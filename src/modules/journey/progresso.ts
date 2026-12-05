// Quanto do curso já passou (0 a 1), contando do começo do ano de início ao começo do ano de fim.
export function progressoDoCurso(inicio: number, fim: number, hoje: Date) {
  const de = new Date(inicio, 0, 1).getTime()
  const ate = new Date(fim, 0, 1).getTime()
  return Math.min(1, Math.max(0, (hoje.getTime() - de) / (ate - de)))
}
