export interface Question {
  factor1: number
  factor2: number
  answer: number
}

const ALL = [2, 3, 4, 5, 6, 7, 8, 9]

export function generateQuestion(tables: number[] = []): Question {
  const tablePool = tables.length > 0 ? tables : ALL
  const factor1 = tablePool[Math.floor(Math.random() * tablePool.length)]
  const factor2 = ALL[Math.floor(Math.random() * ALL.length)]
  return { factor1, factor2, answer: factor1 * factor2 }
}
