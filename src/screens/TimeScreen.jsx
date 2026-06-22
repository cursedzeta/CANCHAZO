import { useState } from 'react'
import AppHeader from '../components/AppHeader'
import { formatDateLong } from '../utils/format'
import './TimeScreen.css'

const ALL_SLOTS = [
  '09:00','10:00','11:00','12:00','13:00','14:00',
  '15:00','16:00','17:00','18:00','19:00','20:00',
  '21:00','22:00',
]
const TAKEN = new Set(['11:00', '14:00', '19:00', '21:00'])

export default function TimeScreen({ nav, selectedDate, selectedTime, onTimeSelect, back }) {
  const [picked, setPicked] = useState(selectedTime)

  const availableCount = ALL_SLOTS.filter(s => !TAKEN.has(s)).length

  return (
    <div className="screen">
      <AppHeader {...nav} back={back} />

      <main className="page" id="main-content">
        <div className="container container-narrow">
          <p className="step-tag">Paso 2 de 3</p>
          <h1 className="step-title">¿A qué hora?</h1>
          <p className="time-date-label">{formatDateLong(selectedDate)}</p>

          <div className="time-card">
            <div className="time-legend" aria-hidden="true">
              <span className="legend-item"><span className="legend-dot dot-free" /> Disponible</span>
              <span className="legend-item"><span className="legend-dot dot-taken" /> Ocupado</span>
            </div>
            <p className="sr-only">{availableCount} horarios disponibles de {ALL_SLOTS.length} totales</p>

            <div
              className="time-grid"
              role="group"
              aria-label="Seleccioná un horario disponible"
            >
              {ALL_SLOTS.map((slot) => {
                const taken = TAKEN.has(slot)
                const selected = picked === slot
                const label = taken
                  ? `${slot} horas, ocupado`
                  : selected
                    ? `${slot} horas, disponible, seleccionado`
                    : `${slot} horas, disponible`
                return (
                  <button
                    key={slot}
                    className={['time-chip', taken ? 'chip-taken' : 'chip-free', selected ? 'chip-selected' : ''].join(' ')}
                    onClick={() => !taken && setPicked(slot)}
                    disabled={taken}
                    aria-label={label}
                    aria-pressed={!taken ? selected : undefined}
                  >
                    {slot}
                  </button>
                )
              })}
            </div>
          </div>

          {picked && (
            <p className="sr-only" aria-live="polite" aria-atomic="true">
              Horario seleccionado: {picked} horas
            </p>
          )}

          <button
            className="btn-primary time-continue"
            onClick={() => picked && onTimeSelect(picked)}
            disabled={!picked}
            aria-label={
              picked
                ? `Ver canchas disponibles para las ${picked}`
                : 'Seleccioná un horario para continuar'
            }
          >
            Ver canchas disponibles
            <span aria-hidden="true"> →</span>
          </button>
        </div>
      </main>
    </div>
  )
}
