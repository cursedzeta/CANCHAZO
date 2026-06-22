import AppHeader from '../components/AppHeader'
import { formatDate } from '../utils/format'
import './ConfirmScreen.css'

export default function ConfirmScreen({ nav, booking, onViewBookings, onNewBooking }) {
  if (!booking) return null
  const { court, date, time, code } = booking

  return (
    <div className="screen">
      <AppHeader {...nav} />

      <main className="page confirm-page" id="main-content">
        <div className="confirm-wrap" role="status" aria-live="polite" aria-label="Reserva confirmada exitosamente">
          <div className="confirm-check-wrap">
            <div className="confirm-check" aria-hidden="true">✓</div>
          </div>

          <h1 className="confirm-title">¡Reserva confirmada!</h1>
          <p className="confirm-sub">Te esperamos en el Complejo Canchazo</p>

          <div className="confirm-card" aria-label={`Detalle de reserva: ${court.name}`}>
            <div className="confirm-card-img-wrap">
              <img src={court.image} alt={`Imagen de ${court.name}`} className="confirm-card-img" />
              <div className="confirm-card-img-overlay" aria-hidden="true" />
              <div className="confirm-card-img-label" aria-hidden="true">
                <p className="ccil-name">{court.name}</p>
                <p className="ccil-type">{court.type}</p>
              </div>
            </div>

            <div className="confirm-card-body">
              <div className="confirm-row">
                <span className="confirm-row-icon" aria-hidden="true">📅</span>
                <span className="sr-only">Fecha: </span>
                <span className="confirm-row-val">{formatDate(date)}</span>
              </div>
              <div className="confirm-row">
                <span className="confirm-row-icon" aria-hidden="true">🕐</span>
                <span className="sr-only">Horario: </span>
                <span className="confirm-row-val">{time} hs</span>
              </div>
              <div className="confirm-row">
                <span className="confirm-row-icon" aria-hidden="true">📍</span>
                <span className="sr-only">Lugar: </span>
                <span className="confirm-row-val">Complejo Canchazo</span>
              </div>
              {booking.payment && (
                <div className="confirm-row">
                  <span className="confirm-row-icon" aria-hidden="true">💳</span>
                  <span className="sr-only">Método de pago: </span>
                  <span className="confirm-row-val">
                    {booking.payment.label}
                    {booking.payment.method === 'cash' && ' · A pagar al llegar'}
                  </span>
                </div>
              )}

              <div className="confirm-code-box">
                <span className="confirm-code-label">Código de reserva</span>
                <span className="confirm-code" aria-label={`Código: ${code}`}>{code}</span>
              </div>
            </div>
          </div>

          <div className="confirm-actions">
            <button className="btn-primary confirm-btn" onClick={onViewBookings}>
              Ver mis reservas
            </button>
            <button className="btn-outline confirm-btn" onClick={onNewBooking}>
              Nueva reserva
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
