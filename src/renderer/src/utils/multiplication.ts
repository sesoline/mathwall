export interface Question {
  factor1: number
  factor2: number
  answer: number
}

export function generateQuestion(tables: number[] = []): Question {
  const pool = tables.length > 0 ? tables : [2, 3, 4, 5, 6, 7, 8, 9]
  const factor1 = pool[Math.floor(Math.random() * pool.length)]
  const factor2 = pool[Math.floor(Math.random() * pool.length)]
  return { factor1, factor2, answer: factor1 * factor2 }
}
