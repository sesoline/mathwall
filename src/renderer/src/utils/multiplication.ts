export interface Question {
  factor1: number
  factor2: number
  answer: number
}

export function generateQuestion(): Question {
  const factor1 = Math.floor(Math.random() * 8) + 2 // 2-9
  const factor2 = Math.floor(Math.random() * 8) + 2 // 2-9
  return { factor1, factor2, answer: factor1 * factor2 }
}
