import { useEffect, useRef, useState } from 'react'
import TopBar from './components/TopBar'
import ConfigModal from './components/ConfigModal'
import MultiplicationModal from './components/MultiplicationModal'
import { generateQuestion, type Question } from './utils/multiplication'

const DEFAULT_URL = 'https://www.friv.com/?play-juegos'
const DEFAULT_INTERVAL = 60

function App(): JSX.Element {
  const webviewRef = useRef<Electron.WebviewTag>(null)
  const [config, setConfig] = useState<{ url: string; intervalSeconds: number } | null>(null)
  const [showConfig, setShowConfig] = useState(true)
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null)
  const [challengeMode, setChallengeMode] = useState<'small' | 'fullscreen' | null>(null)
  const [secondsLeft, setSecondsLeft] = useState(5)

  const currentUrl = config?.url ?? DEFAULT_URL

  const handleConfirm = (url: string, intervalSeconds: number): void => {
    setConfig({ url, intervalSeconds })
    setShowConfig(false)
    if (webviewRef.current) {
      webviewRef.current.src = url
    }
  }

  const handleCancel = (): void => {
    setShowConfig(false)
  }

  // Main challenge timer: fires every intervalSeconds when config is active
  useEffect(() => {
    if (!config || showConfig || challengeMode !== null) return

    const timer = setTimeout(() => {
      setCurrentQuestion(generateQuestion())
      setChallengeMode('small')
    }, config.intervalSeconds * 1000)

    return () => clearTimeout(timer)
  }, [config, showConfig, challengeMode])

  // 5-second countdown for small mode
  useEffect(() => {
    if (challengeMode !== 'small') return

    let count = 5
    setSecondsLeft(count)

    const timer = setInterval(() => {
      count--
      setSecondsLeft(count)
      if (count <= 0) {
        clearInterval(timer)
        setChallengeMode('fullscreen')
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [challengeMode])

  const handleCorrectAnswer = (): void => {
    setCurrentQuestion(null)
    setChallengeMode(null)
  }

  return (
    <div className="app">
      {!showConfig && (
        <webview
          ref={webviewRef}
          src={currentUrl}
          style={{
            position: 'absolute',
            top: 48,
            left: 0,
            right: 0,
            bottom: 0,
            display: challengeMode === 'fullscreen' ? 'none' : 'block'
          }}
        />
      )}
      <TopBar onSettingsClick={() => setShowConfig(true)} />
      {showConfig && (
        <ConfigModal
          initialUrl={config?.url ?? DEFAULT_URL}
          initialInterval={config?.intervalSeconds ?? DEFAULT_INTERVAL}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      )}
      {/* FIXME: temporarily disabled to debug white overlay */}
      {/*currentQuestion && challengeMode && (
        <MultiplicationModal
          factor1={currentQuestion.factor1}
          factor2={currentQuestion.factor2}
          mode={challengeMode}
          secondsLeft={secondsLeft}
          onCorrect={handleCorrectAnswer}
        />
      )*/}
    </div>
  )
}

export default App
