import { useState } from 'react'
import BrandLogo from '../components/BrandLogo'
import './AuthScreen.css'

function IconGoogle() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  )
}

function IconFacebook() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  )
}

export default function LoginScreen({ onLogin, onRegister }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const raw = email.split('@')[0].replace(/[._-]/g, ' ').trim()
    const parts = raw.split(' ').filter(Boolean)
    const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : '')
    onLogin({ nombre: cap(parts[0]) || 'Jugador', apellido: cap(parts[1]) || '', email })
  }

  const handleGoogleLogin = () => {
    onLogin({ nombre: 'Usuario', apellido: 'Google', email: 'usuario@gmail.com' })
  }

  const handleFacebookLogin = () => {
    onLogin({ nombre: 'Usuario', apellido: 'Facebook', email: 'usuario@facebook.com' })
  }

  return (
    <div className="auth-screen">
      <div className="auth-bg" />
      <div className="auth-overlay" />

      <div className="auth-content">
        <div className="auth-card" role="main">
          <div className="auth-brand">
            <span className="auth-complejo">COMPLEJO</span>
            <BrandLogo variant="fluid" color="#162d08" />
          </div>

          <p className="auth-welcome">Bienvenido de nuevo</p>

          {/* Botones de login social */}
          <div className="auth-social" role="group" aria-label="Iniciar sesión con redes sociales">
            <button
              type="button"
              className="auth-social-btn"
              aria-label="Continuar con Google"
              onClick={handleGoogleLogin}
            >
              <IconGoogle />
              <span>Continuar con Google</span>
            </button>
            <button
              type="button"
              className="auth-social-btn"
              aria-label="Continuar con Facebook"
              onClick={handleFacebookLogin}
            >
              <IconFacebook />
              <span>Continuar con Facebook</span>
            </button>
          </div>

          <div className="auth-divider" role="separator" aria-hidden="true">
            <span>o ingresá con tu email</span>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="field-group">
              <label className="field-label" htmlFor="login-email">
                Email <span className="req" aria-hidden="true">*</span>
                <span className="sr-only">(obligatorio)</span>
              </label>
              <input
                id="login-email"
                className="field-input"
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-required="true"
                autoComplete="email"
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="login-password">
                Contraseña <span className="req" aria-hidden="true">*</span>
                <span className="sr-only">(obligatorio)</span>
              </label>
              <input
                id="login-password"
                className="field-input"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                aria-required="true"
                autoComplete="current-password"
              />
            </div>

            <button className="btn-primary auth-submit" type="submit">
              Iniciar sesión
            </button>
          </form>

          <div className="auth-footer">
            <span className="auth-footer-text">¿No tenés cuenta?</span>
            <button className="auth-link" onClick={onRegister}>Registrate</button>
          </div>
        </div>
      </div>
    </div>
  )
}
