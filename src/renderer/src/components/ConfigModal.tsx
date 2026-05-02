import { useState } from 'react'

const ALL_TABLES = [2, 3, 4, 5, 6, 7, 8, 9]

interface ConfigModalProps {
  initialUrl: string
  initialInterval: number
  initialModalDuration: number
  initialTables: number[]
  isFirstSetup?: boolean
  onConfirm: (url: string, intervalSeconds: number, modalDuration: number, tables: number[]) => void
  onCancel: () => void
}

function ConfigModal({
  initialUrl,
  initialInterval,
  initialModalDuration,
  initialTables,
  isFirstSetup = false,
  onConfirm,
  onCancel
}: ConfigModalProps): JSX.Element {
  const [url, setUrl] = useState(initialUrl)
  const [interval, setIntervalVal] = useState(String(initialInterval))
  const [modalDuration, setModalDuration] = useState(initialModalDuration)
  const [tables, setTables] = useState<number[]>(
    initialTables.length === 0 ? ALL_TABLES : initialTables
  )

  const allSelected = tables.length === ALL_TABLES.length

  const toggleAll = (): void => {
    setTables(allSelected ? ALL_TABLES : ALL_TABLES)
  }

  const toggleTable = (n: number): void => {
    setTables((prev) => {
      if (prev.includes(n)) {
        const next = prev.filter((t) => t !== n)
        return next.length === 0 ? [n] : next
      }
      return [...prev, n].sort((a, b) => a - b)
    })
  }

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault()
    const seconds = parseInt(interval, 10)
    if (isNaN(seconds) || seconds <= 0) return
    const selectedTables = allSelected ? [] : tables
    onConfirm(url, seconds, modalDuration, selectedTables)
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Configuración</h2>

        <form onSubmit={handleSubmit}>
          <label>
            URL del juego
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://..."
            />
          </label>

          <label>
            Intervalo entre preguntas (segundos)
            <input
              type="number"
              min="10"
              value={interval}
              onChange={(e) => setIntervalVal(e.target.value)}
            />
          </label>

          <div className="modal-divider" />

          <div className="form-row">
            <label style={{ marginBottom: 0 }}>
              Duración del desafío
            </label>
            <span className="form-value-badge">{modalDuration}s</span>
          </div>
          <input
            type="range"
            min="5"
            max="60"
            step="1"
            value={modalDuration}
            onChange={(e) => setModalDuration(Number(e.target.value))}
            style={{ marginBottom: '16px' }}
          />

          <div className="modal-divider" />

          <div className="tables-section">
            <span className="tables-section-label">Tablas de multiplicar</span>
            <div className="tables-all-row">
              <label className="table-checkbox table-checkbox-all">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={toggleAll}
                />
                <span className="table-checkbox-label">Todas las tablas</span>
              </label>
            </div>
            <div className="tables-grid">
              {ALL_TABLES.map((n) => (
                <label key={n} className="table-checkbox">
                  <input
                    type="checkbox"
                    checked={allSelected || tables.includes(n)}
                    onChange={() => {
                      if (allSelected) {
                        setTables(ALL_TABLES.filter((t) => t !== n))
                      } else {
                        toggleTable(n)
                      }
                    }}
                  />
                  <span className="table-checkbox-label">×{n}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            {!isFirstSetup && (
              <button type="button" onClick={onCancel}>
                Cancelar
              </button>
            )}
            <button type="submit">Guardar</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ConfigModal
