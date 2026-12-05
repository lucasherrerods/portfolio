import type { Movimento } from './cubo'

// Embaralhamento fixo; a página o desfaz de trás para frente conforme desce.
export const embaralhamento: Movimento[] = ['R', 'U', "F'", 'L', 'D', "B'", 'R', 'U', "L'", 'F', "D'", 'B', "U'", 'R']

