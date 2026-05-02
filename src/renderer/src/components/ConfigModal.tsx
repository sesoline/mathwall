import { useState } from 'react'

interface ConfigModalProps {
  initialUrl: string
  initialInterval: number
  onConfirm: (url: string, intervalSeconds: number) => void
  onCancel: () => void
}

function ConfigModal({ initialUrl, initialInterval, onConfirm, onCancel }: ConfigModalProps): JSX.Element {
  const [url, setUrl] = useState(initialUrl)
  const [interval, setInterval] = useState(String(initialInterval))

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault()
    const seconds = parseInt(interval, 10)
    if (isNaN(seconds) || seconds <= 0) return
    onConfirm(url, seconds)
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Configuracion</h2>
        <form onSubmit={handleSubmit}>
          <label>
            URL:
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </label>
          <label>
            Intervalo (segundos):
            <input
              type="number"
              min="1"
              value={interval}
              onChange={(e) => setInterval(e.target.value)}
            />
          </label>
          <div className="modal-actions">
            <button type="submit">Guardar</button>
            <button type="button" onClick={onCancel}>
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ConfigModal
