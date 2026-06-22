import AppHeader from '../components/AppHeader'
import { formatDate, formatPrice } from '../utils/format'
import './CourtDetailScreen.css'

export default function CourtDetailScreen({ nav, court, date, time, onContinue, back }) {
  if (!court) return null

  const chips = [
    court.surface,
    court.covered ? 'Cubierta' : 'Al aire libre',
    court.lights ? 'Iluminada' : null,
  ].filter(Boolean)

  return (
    <div className="screen">
      <AppHeader {...nav} back={back} />

      <main id="main-content" className="detail-grid" aria-label={`Detalle de ${court.name}`}>
        {/* HERO IMAGE */}
        <div className="detail-hero" aria-hidden="true">
          <img src={court.image} alt="" className="detail-hero-img" />
          <div className="detail-hero-overlay" />
          <div className="detail-hero-labels">
            <span className="detail-type-badge">{court.type}</span>
            <p className="detail-court-name">{court.name}</p>
          </div>
        </div>

        {/* INFO PANEL */}
        <div className="detail-panel">
          <h1 className="sr-only">{court.name} — {court.type}</h1>

          <div className="detail-chips" aria-label="Características de la cancha">
            {chips.map((chip) => (
              <span key={chip} className="detail-chip">{chip}</span>
            ))}
          </div>

          <p className="detail-description">{court.description}</p>

          <div className="detail-booking-info" aria-label="Detalle de la reserva">
            <div className="detail-booking-row">
              <span className="detail-booking-label">Fecha</span>
              <span className="detail-booking-value">{formatDate(date)}</span>
            </div>
            <div className="detail-booking-row">
              <span className="detail-booking-label">Horario</span>
              <span className="detail-booking-value">{time} hs</span>
            </div>
            <div className="detail-booking-row detail-booking-total">
              <span className="detail-booking-label">Precio</span>
              <span className="detail-booking-value detail-price">{formatPrice(court.price)}</span>
            </div>
          </div>

          <button
            className="btn-primary detail-confirm"
            onClick={onContinue}
            aria-label={`Continuar al pago de ${court.name}, ${formatPrice(court.price)}`}
          >
            Continuar al pago
            <span aria-hidden="true"> →</span>
          </button>
        </div>
      </main>
    </div>
  )
}
