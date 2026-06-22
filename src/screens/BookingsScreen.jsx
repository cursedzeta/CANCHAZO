import { useState } from 'react'
import AppHeader from '../components/AppHeader'
import { formatDate } from '../utils/format'
import './BookingsScreen.css'

export default function BookingsScreen({ nav, bookings, onNewBooking, onCancelBooking, back }) {
  const [confirmingId, setConfirmingId] = useState(null)

  const handleCancelClick = (bookingId) => {
    setConfirmingId(bookingId)
  }

  const handleConfirmCancel = (bookingId) => {
    onCancelBooking(bookingId)
    setConfirmingId(null)
  }

  const handleDismissCancel = () => {
    setConfirmingId(null)
  }

  return (
    <div className="screen">
      <AppHeader {...nav} back={back} />

      <main className="page" id="main-content">
        <div className="container">
          <div className="bookings-head">
            <div>
              <p className="step-tag" aria-live="polite">
                {bookings.length} {bookings.length === 1 ? 'reserva' : 'reservas'}
              </p>
              <h1 className="step-title">Mis reservas</h1>
            </div>
            {bookings.length > 0 && (
              <button className="btn-primary bookings-new-desktop" onClick={onNewBooking}>
                + Nueva reserva
              </button>
            )}
          </div>

          {bookings.length === 0 ? (
            <div className="bookings-empty" role="status">
              <span className="bookings-empty-icon" aria-hidden="true">📋</span>
              <p className="bookings-empty-title">Sin reservas aún</p>
              <p className="bookings-empty-sub">Reservá tu primera cancha y aparecerá acá</p>
              <button className="btn-primary bookings-empty-btn" onClick={onNewBooking}>
                Reservar cancha
              </button>
            </div>
          ) : (
            <ul className="bookings-grid" aria-label="Lista de reservas">
              {bookings.map((b, i) => (
                <li key={b.id} className="booking-card" style={{ animationDelay: `${i * 70}ms` }}>
                  <div className="booking-card-img-wrap">
                    <img
                      src={b.court.image}
                      alt={`Imagen de ${b.court.name}`}
                      className="booking-card-img"
                      loading="lazy"
                    />
                    <div className="booking-card-img-overlay" aria-hidden="true" />
                    <span className="booking-status-badge" aria-label="Estado: confirmada">✓ Confirmada</span>
                    <div className="booking-card-img-label" aria-hidden="true">
                      <p className="bcil-name">{b.court.name}</p>
                      <p className="bcil-type">{b.court.type}</p>
                    </div>
                  </div>
                  <div className="booking-card-body">
                    <div className="booking-meta">
                      <span className="booking-meta-item">
                        <span aria-hidden="true">📅</span>
                        <span className="sr-only">Fecha:</span> {formatDate(b.date)}
                      </span>
                      <span className="booking-meta-item">
                        <span aria-hidden="true">🕐</span>
                        <span className="sr-only">Horario:</span> {b.time} hs
                      </span>
                    </div>
                    <p className="booking-card-court-name">{b.court.name} · {b.court.type}</p>
                    <p className="booking-code">
                      <span className="sr-only">Código de reserva: </span>
                      {b.code}
                    </p>

                    {confirmingId === b.id ? (
                      <div className="booking-cancel-confirm" role="alertdialog" aria-label="Confirmar cancelación">
                        <p className="booking-cancel-confirm-text">¿Cancelar esta reserva?</p>
                        <div className="booking-cancel-confirm-actions">
                          <button
                            className="btn-cancel-confirm"
                            onClick={() => handleConfirmCancel(b.id)}
                            aria-label={`Confirmar cancelación de ${b.court.name} el ${formatDate(b.date)}`}
                          >
                            Sí, cancelar
                          </button>
                          <button
                            className="btn-cancel-dismiss"
                            onClick={handleDismissCancel}
                            aria-label="Mantener reserva"
                          >
                            No, mantener
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        className="btn-cancel-booking"
                        onClick={() => handleCancelClick(b.id)}
                        aria-label={`Cancelar reserva de ${b.court.name} el ${formatDate(b.date)} a las ${b.time}`}
                      >
                        Cancelar reserva
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  )
}
