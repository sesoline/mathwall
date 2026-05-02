import { useEffect, useRef, useState } from 'react'

interface MultiplicationModalProps {
  factor1: number
  factor2: number
  mode: 'small' | 'fullscreen'
  secondsLeft: number
  onCorrect: () => void
}

function MultiplicationModal({
  factor1,
  factor2,
  mode,
  secondsLeft,
  onCorrect
}: MultiplicationModalProps): JSX.Element {
  const [answer, setAnswer] = useState('')
  const [wrong, setWrong] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setAnswer('')
    setWrong(false)
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [factor1, factor2, mode])

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault()
    const num = parseInt(answer, 10)
    if (num === factor1 * factor2) {
      onCorrect()
    } else {
      setWrong(true)
      setAnswer('')
      if (inputRef.current) {
        inputRef.current.focus()
      }
    }
  }

  return (
    <div className={`multiplication-overlay multiplication-overlay--${mode}`}>
      <div className={`multiplication-modal multiplication-modal--${mode}`}>
        {mode === 'small' && (
          <div className="multiplication-countdown">{secondsLeft}s</div>
        )}
        <div className="multiplication-question">
          {factor1} × {factor2} = ?
        </div>
        <form onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            type="number"
            className="multiplication-input"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Respuesta"
          />
        </form>
        {wrong && (
          <p className="multiplication-wrong">Incorrecto, intenta de nuevo</p>
        )}
      </div>
    </div>
  )
}

export default MultiplicationModal
