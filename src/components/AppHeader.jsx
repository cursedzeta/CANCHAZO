import BrandLogo from './BrandLogo'
import './AppHeader.css'

function IconLogout() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  )
}

export default function AppHeader({ onHome, onLogout, user, back }) {
  return (
    <header className="app-header">
      {/* Skip link: permite a usuarios de teclado/Narrator saltar al contenido principal */}
      <a href="#main-content" className="skip-link">Saltar al contenido principal</a>
      <div className="app-header-inner">
        <div className="app-header-left">
          {back && (
            <button className="hdr-back" onClick={back} aria-label="Volver">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          )}
          <button
            className="hdr-brand"
            onClick={onHome}
            aria-label="Ir al inicio"
            disabled={!onHome}
          >
            <BrandLogo variant="header" color="#ffffff" />
          </button>
        </div>

        <nav className="app-header-nav" aria-label="Menú de usuario">
          {user && (
            <div className="hdr-user">
              <span
                className="hdr-user-avatar"
                aria-hidden="true"
              >
                {user.nombre ? user.nombre.charAt(0).toUpperCase() : 'U'}
              </span>
              <span className="hdr-user-name" aria-label={`Sesión iniciada como ${user.nombre}`}>
                {user.nombre}
              </span>
              {onLogout && (
                <button className="hdr-logout" onClick={onLogout} aria-label="Cerrar sesión">
                  <IconLogout />
                </button>
              )}
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}
