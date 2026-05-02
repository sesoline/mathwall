interface TopBarProps {
  onSettingsClick: () => void
}

function TopBar({ onSettingsClick }: TopBarProps): JSX.Element {
  return (
    <div className="topbar">
      <span className="topbar-title">MathWall</span>
      <button className="topbar-btn" onClick={onSettingsClick}>
        Configuracion
      </button>
    </div>
  )
}

export default TopBar
