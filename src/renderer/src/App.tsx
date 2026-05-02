import { useEffect, useMemo, useRef, useState } from 'react'
import TopBar from './components/TopBar'
import ConfigModal from './components/ConfigModal'
import MultiplicationModal from './components/MultiplicationModal'
import PasswordModal from './components/PasswordModal'
import { generateQuestion, type Question } from './utils/multiplication'

const DEFAULT_URL = 'https://www.friv.com/?play-juegos'
const DEFAULT_INTERVAL = 60
const DEFAULT_MODAL_DURATION = 10

const SESSION_EMOJIS = ['🦁','🐸','🦊','🐶','🦋','🌟','🍕','🎈','🚀','🌈','⚡','🎸','🐙','🦄','🎯','🦀','🍉','🔥','🎺','🐲']

interface AppConfig {
  url: string
  intervalSeconds: number
  modalDuration: number
  tables: number[]
}

function App(): JSX.Element {
  const webviewRef = useRef<Electron.WebviewTag>(null)
  const [sessionPassword, setSessionPassword] = useState<string | null>(null)
  const [config, setConfig] = useState<AppConfig | null>(null)
  const [showConfig, setShowConfig] = useState(false)
  const [showPasswordModal, setShowPasswordModal] = useState<'create' | 'verify' | null>('create')
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null)
  const [challengeMode, setChallengeMode] = useState<'small' | 'fullscreen' | null>(null)
  const [secondsLeft, setSecondsLeft] = useState(DEFAULT_MODAL_DURATION)

  const sessionEmojis = useMemo(() => {
    const pick = (): string => SESSION_EMOJIS[Math.floor(Math.random() * SESSION_EMOJIS.length)]
    return `${pick()} ${pick()} ${pick()}`
  }, [])

  const currentUrl = config?.url ?? DEFAULT_URL

  const handlePasswordCreate = (password?: string): void => {
    if (password) {
      setSessionPassword(password)
      setShowPasswordModal(null)
      setShowConfig(true)
    }
  }

  const handlePasswordVerify = (): void => {
    setShowPasswordModal(null)
    setShowConfig(true)
  }

  const handleSettingsClick = (): void => {
    setShowPasswordModal('verify')
  }

  const normalizeUrl = (raw: string): string => {
    const trimmed = raw.trim()
    if (/^https?:\/\//i.test(trimmed)) return trimmed
    return `https://${trimmed}`
  }

  const handleConfirm = (
    url: string,
    intervalSeconds: number,
    modalDuration: number,
    tables: number[]
  ): void => {
    const normalizedUrl = normalizeUrl(url)
    setConfig({ url: normalizedUrl, intervalSeconds, modalDuration, tables })
    setShowConfig(false)
    if (webviewRef.current) {
      webviewRef.current.src = normalizedUrl
    }
  }

  const handleCancel = (): void => {
    setShowConfig(false)
  }

  // Main challenge timer
  useEffect(() => {
    if (!config || showConfig || challengeMode !== null || showPasswordModal !== null) return

    const timer = setTimeout(() => {
      setCurrentQuestion(generateQuestion(config.tables))
      setChallengeMode('small')
    }, config.intervalSeconds * 1000)

    return () => clearTimeout(timer)
  }, [config, showConfig, challengeMode, showPasswordModal])

  // Countdown for small mode → fullscreen
  useEffect(() => {
    if (challengeMode !== 'small') return

    const duration = config?.modalDuration ?? DEFAULT_MODAL_DURATION
    let count = duration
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
  }, [challengeMode, config?.modalDuration])

  const handleCorrectAnswer = (): void => {
    setCurrentQuestion(null)
    setChallengeMode(null)
  }

  return (
    <div className="app">
      <TopBar
        onSettingsClick={handleSettingsClick}
        sessionEmojis={sessionEmojis}
      />
      {!showConfig && sessionPassword && (
        <webview
          ref={webviewRef}
          src={currentUrl}
          className={`webview${challengeMode === 'fullscreen' ? ' webview--hidden' : ''}`}
        />
      )}
      {showPasswordModal === 'create' && (
        <PasswordModal
          mode="create"
          onSuccess={handlePasswordCreate}
        />
      )}
      {showPasswordModal === 'verify' && sessionPassword && (
        <PasswordModal
          mode="verify"
          sessionPassword={sessionPassword}
          onSuccess={handlePasswordVerify}
        />
      )}
      {showConfig && config !== null && (
        <ConfigModal
          initialUrl={config.url}
          initialInterval={config.intervalSeconds}
          initialModalDuration={config.modalDuration}
          initialTables={config.tables}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      )}
      {showConfig && config === null && (
        <ConfigModal
          initialUrl={DEFAULT_URL}
          initialInterval={DEFAULT_INTERVAL}
          initialModalDuration={DEFAULT_MODAL_DURATION}
          initialTables={[]}
          isFirstSetup
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      )}
      {currentQuestion && challengeMode && (
        <MultiplicationModal
          factor1={currentQuestion.factor1}
          factor2={currentQuestion.factor2}
          mode={challengeMode}
          secondsLeft={secondsLeft}
          onCorrect={handleCorrectAnswer}
        />
      )}
    </div>
  )
}

export default App
