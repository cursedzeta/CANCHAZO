import AppHeader from '../components/AppHeader'
import { COURTS } from '../data/courts'
import { formatDateLong, formatPrice } from '../utils/format'
import './CourtsScreen.css'

export default function CourtsScreen({ nav, date, time, onSelectCourt, back }) {
  const availableCount = COURTS.filter(c => c.available).length

  return (
    <div className="screen">
      <AppHeader {...nav} back={back} />

      <main className="page" id="main-content">
        <div className="container">
          <p className="step-tag">Paso 3 de 3</p>
          <h1 className="step-title">Elegí tu cancha</h1>
          <p className="courts-datetime">
            <span aria-hidden="true">📅</span>
            <span className="sr-only">Fecha:</span> {formatDateLong(date)}
            <span aria-hidden="true"> &nbsp;·&nbsp; 🕐</span>
            <span className="sr-only">, horario:</span> {time} hs
          </p>
          <p className="sr-only">{availableCount} canchas disponibles</p>

          <ul className="courts-grid" aria-label="Lista de canchas">
            {COURTS.map((court, i) => {
              const fullLabel = court.available
                ? `${court.name}, ${court.type}, ${court.surface}, ${court.covered ? 'cubierta' : 'al aire libre'}${court.lights ? ', iluminada' : ''}, precio ${formatPrice(court.price)}. Presioná para reservar.`
                : `${court.name}, ${court.type}, no disponible para este horario`

              return court.available ? (
                <li key={court.id} style={{ animationDelay: `${i * 70}ms` }}>
                  <button
                    className="court-card court-card-btn"
                    onClick={() => onSelectCourt(court)}
                    aria-label={fullLabel}
                  >
                    <div className="court-card-img-wrap">
                      <img
                        src={court.image}
                        alt={`Imagen de ${court.name}`}
                        className="court-card-img"
                        loading="lazy"
                      />
                      <span className="court-badge badge-ok" aria-hidden="true">Disponible</span>
                    </div>

                    <div className="court-card-info">
                      <div className="court-card-head">
                        <p className="court-card-name">{court.name}</p>
                        <p className="court-card-type">{court.type}</p>
                      </div>
                      <p className="court-card-meta" aria-hidden="true">
                        {court.surface} · {court.covered ? 'Cubierta' : 'Al aire libre'}
                        {court.lights ? ' · Iluminada' : ''}
                      </p>
                      <div className="court-card-foot">
                        <span className="court-card-price">{formatPrice(court.price)}</span>
                        <span className="court-card-cta" aria-hidden="true">Reservar →</span>
                      </div>
                    </div>
                  </button>
                </li>
              ) : (
                <li key={court.id} style={{ animationDelay: `${i * 70}ms` }}>
                  <div
                    className="court-card court-card-unavailable"
                    aria-label={fullLabel}
                    aria-disabled="true"
                  >
                    <div className="court-card-img-wrap">
                      <img
                        src={court.image}
                        alt={`Imagen de ${court.name}`}
                        className="court-card-img"
                        loading="lazy"
                      />
                      <div className="court-card-unavail-overlay" aria-hidden="true">
                        <span>No disponible</span>
                      </div>
                      <span className="court-badge badge-no" aria-hidden="true">Ocupada</span>
                    </div>

                    <div className="court-card-info">
                      <div className="court-card-head">
                        <p className="court-card-name">{court.name}</p>
                        <p className="court-card-type">{court.type}</p>
                      </div>
                      <p className="court-card-meta" aria-hidden="true">
                        {court.surface} · {court.covered ? 'Cubierta' : 'Al aire libre'}
                        {court.lights ? ' · Iluminada' : ''}
                      </p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </main>
    </div>
  )
}
