import { useState } from 'react'
import AppHeader from '../components/AppHeader'
import { formatMonthYear, formatDateLong } from '../utils/format'
import './DateScreen.css'

const DAY_LABELS = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do']
const DAY_LABELS_FULL = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
const MONTH_NAMES_FULL = [
  'enero','febrero','marzo','abril','mayo','junio',
  'julio','agosto','septiembre','octubre','noviembre','diciembre',
]
const DAY_NAMES_FULL = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado']

function Calendar({ selectedDate, onSelect }) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const init = selectedDate ? new Date(selectedDate + 'T00:00:00') : today
  const [view, setView] = useState(new Date(init.getFullYear(), init.getMonth(), 1))

  const year = view.getFullYear()
  const month = view.getMonth()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstOffset = (new Date(year, month, 1).getDay() + 6) % 7

  const cells = []
  for (let i = 0; i < firstOffset; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  const toDate = (d) => new Date(year, month, d)
  const isPast = (d) => toDate(d) < today
  const isToday = (d) => toDate(d).getTime() === today.getTime()
  const isSelected = (d) => {
    if (!selectedDate) return false
    const s = new Date(selectedDate + 'T00:00:00')
    return s.getFullYear() === year && s.getMonth() === month && s.getDate() === d
  }

  const fullDayLabel = (d) => {
    const dt = toDate(d)
    const dayName = DAY_NAMES_FULL[dt.getDay()]
    const monthName = MONTH_NAMES_FULL[month]
    let label = `${dayName} ${d} de ${monthName} de ${year}`
    if (isPast(d)) label += ', no disponible'
    else if (isToday(d)) label += ', hoy, disponible'
    else label += ', disponible'
    if (isSelected(d)) label += ', seleccionado'
    return label
  }

  const select = (d) => {
    if (!d || isPast(d)) return
    const m = String(month + 1).padStart(2, '0')
    const dd = String(d).padStart(2, '0')
    onSelect(`${year}-${m}-${dd}`)
  }

  const prevMonthLabel = `Ir al mes anterior: ${MONTH_NAMES_FULL[(month - 1 + 12) % 12]}`
  const nextMonthLabel = `Ir al mes siguiente: ${MONTH_NAMES_FULL[(month + 1) % 12]}`

  return (
    <div className="calendar" role="group" aria-label={`Calendario: ${formatMonthYear(year, month)}`}>
      <div className="cal-nav" role="group" aria-label="Navegación del calendario">
        <button
          className="cal-nav-btn"
          onClick={() => setView(new Date(year, month - 1, 1))}
          aria-label={prevMonthLabel}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <span className="cal-month-label" aria-live="polite" aria-atomic="true">
          {formatMonthYear(year, month)}
        </span>
        <button
          className="cal-nav-btn"
          onClick={() => setView(new Date(year, month + 1, 1))}
          aria-label={nextMonthLabel}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* Encabezados de días de la semana */}
      <div className="cal-day-labels" role="row" aria-label="Días de la semana">
        {DAY_LABELS.map((l, i) => (
          <abbr
            key={l}
            className="cal-day-label"
            title={DAY_LABELS_FULL[i]}
            role="columnheader"
            aria-label={DAY_LABELS_FULL[i]}
          >
            {l}
          </abbr>
        ))}
      </div>

      {/* Grilla de días */}
      <div className="cal-grid" role="grid" aria-label={`Días de ${MONTH_NAMES_FULL[month]} de ${year}`}>
        {cells.map((d, i) => (
          <button
            key={i}
            role="gridcell"
            className={[
              'cal-cell',
              !d ? 'cal-empty' : '',
              d && isPast(d) ? 'cal-past' : '',
              d && isToday(d) ? 'cal-today' : '',
              d && isSelected(d) ? 'cal-selected' : '',
            ].join(' ')}
            onClick={() => select(d)}
            disabled={!d || isPast(d)}
            aria-label={d ? fullDayLabel(d) : undefined}
            aria-selected={d ? isSelected(d) : undefined}
            aria-hidden={!d ? true : undefined}
            tabIndex={!d ? -1 : 0}
          >
            {d ?? ''}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function DateScreen({ nav, selectedDate, onDateSelect, back }) {
  const [picked, setPicked] = useState(selectedDate)

  const pickedLabel = picked ? formatDateLong(picked) : ''

  return (
    <div className="screen">
      <AppHeader {...nav} back={back} />

      <main className="page" id="main-content">
        <div className="container container-narrow">
          <p className="step-tag">Paso 1 de 3</p>
          <h1 className="step-title">¿Cuándo querés jugar?</h1>

          <div className="date-layout">
            <Calendar selectedDate={picked} onSelect={setPicked} />

            {picked && (
              <p className="sr-only" aria-live="polite" aria-atomic="true">
                Fecha seleccionada: {pickedLabel}
              </p>
            )}

            <button
              className="btn-primary date-continue"
              onClick={() => picked && onDateSelect(picked)}
              disabled={!picked}
              aria-label={picked ? `Continuar con la fecha ${pickedLabel}` : 'Seleccioná una fecha para continuar'}
            >
              Continuar
              <span aria-hidden="true"> →</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
