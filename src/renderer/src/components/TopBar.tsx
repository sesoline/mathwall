interface TopBarProps {
  onSettingsClick: () => void
  sessionEmojis: string
}

function TopBar({ onSettingsClick, sessionEmojis }: TopBarProps): JSX.Element {
  return (
    <div className="topbar">
      <span className="topbar-title">MathWall</span>
      <div className="session-badge">
        <span className="session-badge-label">Sesión</span>
        <span className="session-badge-emojis">{sessionEmojis}</span>
      </div>
      <button className="topbar-btn" onClick={onSettingsClick}>
        Configuración
      </button>
    </div>
  )
}

export default TopBar
