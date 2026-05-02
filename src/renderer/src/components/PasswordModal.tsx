import { useState } from 'react'

interface PasswordModalProps {
  mode: 'create' | 'verify'
  sessionPassword?: string
  onSuccess: (password?: string) => void
}

function PasswordModal({ mode, sessionPassword, onSuccess }: PasswordModalProps): JSX.Element {
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault()
    if (!value.trim()) return

    if (mode === 'create') {
      onSuccess(value)
    } else {
      if (value === sessionPassword) {
        onSuccess()
      } else {
        setError(true)
        setValue('')
        setTimeout(() => setError(false), 1500)
      }
    }
  }

  return (
    <div className="password-modal-overlay">
      <div className="password-modal">
        <span className="password-modal-icon">🔐</span>
        <h2 className="password-modal-title">
          {mode === 'create' ? '¡Crea tu contraseña!' : 'Contraseña requerida'}
        </h2>
        <p className="password-modal-subtitle">
          {mode === 'create'
            ? 'Esta contraseña protege la configuración de la app. Solo tú la conoces.'
            : 'Ingresa la contraseña de esta sesión para continuar.'}
        </p>
        <form className="password-modal-form" onSubmit={handleSubmit}>
          <input
            type="password"
            className="password-modal-input"
            placeholder={mode === 'create' ? 'Nueva contraseña' : '••••••'}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoFocus
          />
          {error && (
            <p className="password-modal-error">Contraseña incorrecta, intenta de nuevo</p>
          )}
          <button type="submit" className="password-modal-btn">
            {mode === 'create' ? 'Guardar contraseña' : 'Entrar'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default PasswordModal
