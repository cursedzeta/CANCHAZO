import { useState } from 'react'
import BrandLogo from '../components/BrandLogo'
import './AuthScreen.css'

export default function RegisterScreen({ onRegister, onBack }) {
  const [form, setForm] = useState({
    nombre: '', apellido: '', email: '', password: '', repeatPassword: '', telefono: '',
  })

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    onRegister({ nombre: form.nombre, apellido: form.apellido, email: form.email })
  }

  return (
    <div className="auth-screen">
      <div className="auth-bg auth-bg-register" />
      <div className="auth-overlay" />

      <div className="auth-content">
        <div className="auth-card auth-card-wide" role="main">
          <div className="auth-brand">
            <span className="auth-complejo">COMPLEJO</span>
            <BrandLogo variant="fluid" color="#162d08" />
          </div>

          <p className="auth-welcome">Creá tu cuenta</p>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="auth-form-grid">
              <div className="field-group">
                <label className="field-label" htmlFor="reg-nombre">
                  Nombre <span className="req" aria-hidden="true">*</span>
                  <span className="sr-only">(obligatorio)</span>
                </label>
                <input
                  id="reg-nombre"
                  className="field-input"
                  type="text"
                  placeholder="José"
                  value={form.nombre}
                  onChange={set('nombre')}
                  required
                  aria-required="true"
                  autoComplete="given-name"
                />
              </div>
              <div className="field-group">
                <label className="field-label" htmlFor="reg-apellido">
                  Apellido <span className="req" aria-hidden="true">*</span>
                  <span className="sr-only">(obligatorio)</span>
                </label>
                <input
                  id="reg-apellido"
                  className="field-input"
                  type="text"
                  placeholder="Arcucci"
                  value={form.apellido}
                  onChange={set('apellido')}
                  required
                  aria-required="true"
                  autoComplete="family-name"
                />
              </div>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="reg-email">
                Email <span className="req" aria-hidden="true">*</span>
                <span className="sr-only">(obligatorio)</span>
              </label>
              <input
                id="reg-email"
                className="field-input"
                type="email"
                placeholder="jarcucci1924@hotmail.com"
                value={form.email}
                onChange={set('email')}
                required
                aria-required="true"
                autoComplete="email"
              />
            </div>

            <div className="auth-form-grid">
              <div className="field-group">
                <label className="field-label" htmlFor="reg-password">
                  Contraseña <span className="req" aria-hidden="true">*</span>
                  <span className="sr-only">(obligatorio)</span>
                </label>
                <input
                  id="reg-password"
                  className="field-input"
                  type="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={set('password')}
                  required
                  aria-required="true"
                  autoComplete="new-password"
                />
              </div>
              <div className="field-group">
                <label className="field-label" htmlFor="reg-repeat">
                  Repetir <span className="req" aria-hidden="true">*</span>
                  <span className="sr-only">contraseña (obligatorio)</span>
                </label>
                <input
                  id="reg-repeat"
                  className="field-input"
                  type="password"
                  placeholder="••••••••"
                  value={form.repeatPassword}
                  onChange={set('repeatPassword')}
                  required
                  aria-required="true"
                  autoComplete="new-password"
                />
              </div>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="reg-telefono">Teléfono</label>
              <input
                id="reg-telefono"
                className="field-input"
                type="tel"
                placeholder="1144782318"
                value={form.telefono}
                onChange={set('telefono')}
                autoComplete="tel"
              />
            </div>

            <p className="required-note">Los elementos con * son obligatorios</p>

            <button className="btn-primary auth-submit" type="submit">Registrarse</button>
          </form>

          <div className="auth-footer">
            <span className="auth-footer-text">¿Ya tenés cuenta?</span>
            <button className="auth-link" onClick={onBack}>Iniciá sesión</button>
          </div>
        </div>
      </div>
    </div>
  )
}
