import BrandLogo from '../components/BrandLogo'
import './HomeScreen.css'

function IconPlus() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  )
}

function IconList() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="3" y1="10" x2="21" y2="10" />
      <line x1="8" y1="15" x2="16" y2="15" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="16" y1="2" x2="16" y2="6" />
    </svg>
  )
}

function IconLogout() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  )
}

export default function HomeScreen({ user, onNewBooking, onBookings, onLogout }) {
  return (
    <div className="home-screen">
      <div className="home-bg" />
      <div className="home-overlay" />

      <div className="home-topbar">
        <div className="home-user-chip">
          <span className="home-user-avatar">
            {user?.nombre ? user.nombre.charAt(0).toUpperCase() : 'U'}
          </span>
          <span className="home-user-text">
            Hola, <strong>{user?.nombre || 'Jugador'}</strong>
          </span>
        </div>
        <button className="home-logout" onClick={onLogout} aria-label="Cerrar sesión">
          <IconLogout />
        </button>
      </div>

      <div className="home-content" id="main-content" role="main">
        <div className="home-hero">
          <span className="home-complejo" aria-hidden="true">COMPLEJO</span>
          <div className="home-logo" role="img" aria-label="Complejo Canchazo">
            <BrandLogo variant="fluid" color="#ffffff" />
          </div>
          <p className="home-tagline">Jugá más, renegá menos. Reservá tu cancha al instante.</p>
        </div>

        <nav className="home-actions" aria-label="Acciones principales">
          <button
            className="home-card home-card-primary"
            onClick={onNewBooking}
            aria-label="Nueva reserva: elegí fecha, hora y cancha"
          >
            <span className="home-card-icon" aria-hidden="true"><IconPlus /></span>
            <span className="home-card-text">
              <span className="home-card-title">Nueva reserva</span>
              <span className="home-card-sub">Elegí fecha, hora y cancha</span>
            </span>
            <span className="home-card-arrow" aria-hidden="true">→</span>
          </button>

          <button
            className="home-card home-card-secondary"
            onClick={onBookings}
            aria-label="Mis reservas: mirá tus canchas reservadas"
          >
            <span className="home-card-icon" aria-hidden="true"><IconList /></span>
            <span className="home-card-text">
              <span className="home-card-title">Mis reservas</span>
              <span className="home-card-sub">Mirá tus canchas reservadas</span>
            </span>
            <span className="home-card-arrow" aria-hidden="true">→</span>
          </button>
        </nav>
      </div>
    </div>
  )
}
