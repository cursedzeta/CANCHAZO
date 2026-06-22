import { useState } from 'react'
import AppHeader from '../components/AppHeader'
import { formatDate, formatPrice } from '../utils/format'
import './PaymentScreen.css'

const METHODS = [
  { id: 'card', label: 'Tarjeta de crédito/débito', desc: 'Visa, Mastercard, Amex' },
  { id: 'mercadopago', label: 'Mercado Pago', desc: 'Pagá con tu dinero en cuenta o QR' },
  { id: 'cash', label: 'Efectivo', desc: 'Pagás al llegar al complejo' },
]

function money(n) {
  return `$${n.toLocaleString('es-AR')}`
}

function IconCard() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" focusable="false">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <line x1="2" y1="10" x2="22" y2="10" />
    </svg>
  )
}
function IconWallet() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" focusable="false">
      <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
      <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
      <path d="M18 12a2 2 0 0 0 0 4h4v-4z" />
    </svg>
  )
}
function IconCash() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" focusable="false">
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <line x1="6" y1="12" x2="6" y2="12" />
      <line x1="18" y1="12" x2="18" y2="12" />
    </svg>
  )
}
const METHOD_ICONS = { card: <IconCard />, mercadopago: <IconWallet />, cash: <IconCash /> }

export default function PaymentScreen({ nav, court, date, time, onPay, back }) {
  const [method, setMethod] = useState('card')
  const [processing, setProcessing] = useState(false)
  const [card, setCard] = useState({ number: '', name: '', exp: '', cvv: '' })

  if (!court) return null

  const onCardNumber = (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 16)
    v = v.replace(/(.{4})/g, '$1 ').trim()
    setCard((c) => ({ ...c, number: v }))
  }
  const onExp = (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 4)
    if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2)
    setCard((c) => ({ ...c, exp: v }))
  }
  const onCvv = (e) => setCard((c) => ({ ...c, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) }))
  const onName = (e) => setCard((c) => ({ ...c, name: e.target.value }))

  const handlePay = () => {
    setProcessing(true)
    const label = METHODS.find((m) => m.id === method).label
    setTimeout(() => onPay({ method, label }), 900)
  }

  const payLabel =
    method === 'cash' ? 'Confirmar reserva' :
    method === 'mercadopago' ? 'Pagar con Mercado Pago' :
    `Pagar ${money(court.price)}`

  return (
    <div className="screen">
      <AppHeader {...nav} back={back} />

      <main className="page" id="main-content">
        <div className="container">
          <p className="step-tag">Pago seguro</p>
          <h1 className="step-title">Elegí cómo pagar</h1>

          <div className="pay-grid">
            {/* ── MÉTODOS + FORM ── */}
            <div className="pay-main">

              {/* Métodos de pago como radiogroup */}
              <div
                className="pay-methods"
                role="radiogroup"
                aria-label="Método de pago"
              >
                {METHODS.map((m) => (
                  <button
                    key={m.id}
                    className={`pay-method ${method === m.id ? 'pay-method-active' : ''} ${m.id === 'mercadopago' ? 'pay-method-mp' : ''}`}
                    onClick={() => setMethod(m.id)}
                    role="radio"
                    aria-checked={method === m.id}
                    aria-label={`${m.label}: ${m.desc}`}
                  >
                    <span className="pay-method-icon" aria-hidden="true">{METHOD_ICONS[m.id]}</span>
                    <span className="pay-method-text">
                      <span className="pay-method-label">{m.label}</span>
                      <span className="pay-method-desc" aria-hidden="true">{m.desc}</span>
                    </span>
                    <span className={`pay-radio ${method === m.id ? 'pay-radio-on' : ''}`} aria-hidden="true" />
                  </button>
                ))}
              </div>

              {/* Panel condicional según método */}
              {method === 'card' && (
                <div className="pay-panel" role="group" aria-label="Datos de la tarjeta">
                  <div className="field-group">
                    <label className="field-label" htmlFor="card-number">Número de tarjeta</label>
                    <input
                      id="card-number"
                      className="field-input"
                      inputMode="numeric"
                      placeholder="1234 5678 9012 3456"
                      value={card.number}
                      onChange={onCardNumber}
                      autoComplete="cc-number"
                      aria-label="Número de tarjeta de crédito o débito"
                    />
                  </div>
                  <div className="field-group">
                    <label className="field-label" htmlFor="card-name">Nombre del titular</label>
                    <input
                      id="card-name"
                      className="field-input"
                      type="text"
                      placeholder="Como figura en la tarjeta"
                      value={card.name}
                      onChange={onName}
                      autoComplete="cc-name"
                    />
                  </div>
                  <div className="pay-card-row">
                    <div className="field-group">
                      <label className="field-label" htmlFor="card-exp">Vencimiento</label>
                      <input
                        id="card-exp"
                        className="field-input"
                        inputMode="numeric"
                        placeholder="MM/AA"
                        value={card.exp}
                        onChange={onExp}
                        autoComplete="cc-exp"
                        aria-label="Fecha de vencimiento de la tarjeta, formato mes barra año"
                      />
                    </div>
                    <div className="field-group">
                      <label className="field-label" htmlFor="card-cvv">CVV</label>
                      <input
                        id="card-cvv"
                        className="field-input"
                        inputMode="numeric"
                        placeholder="123"
                        value={card.cvv}
                        onChange={onCvv}
                        autoComplete="cc-csc"
                        aria-label="Código de seguridad CVV de la tarjeta"
                      />
                    </div>
                  </div>
                </div>
              )}

              {method === 'mercadopago' && (
                <div className="pay-panel pay-info" role="note" aria-label="Información de Mercado Pago">
                  <div className="pay-mp-logo" aria-hidden="true">Mercado Pago</div>
                  <p className="pay-info-text">
                    Te vamos a redirigir a Mercado Pago para que completes el pago con tu dinero en
                    cuenta, tarjeta o escaneando el código QR. Volvés a Canchazo cuando termine.
                  </p>
                </div>
              )}

              {method === 'cash' && (
                <div className="pay-panel pay-info" role="note" aria-label="Información de pago en efectivo">
                  <span className="pay-info-icon" aria-hidden="true">💵</span>
                  <p className="pay-info-text">
                    Reservás tu turno sin adelanto y <strong>pagás en efectivo al llegar al complejo</strong>.
                    Te pedimos puntualidad para no perder la reserva.
                  </p>
                </div>
              )}
            </div>

            {/* ── RESUMEN ── */}
            <aside className="pay-summary" aria-label="Resumen del pedido">
              <div className="pay-summary-card">
                <div className="pay-summary-court">
                  <img src={court.image} alt={`Imagen de ${court.name}`} className="pay-summary-img" />
                  <div>
                    <p className="pay-summary-name">{court.name}</p>
                    <p className="pay-summary-type">{court.type}</p>
                  </div>
                </div>

                <div className="pay-summary-rows">
                  <div className="pay-summary-row">
                    <span><span aria-hidden="true">📅</span> <span className="sr-only">Fecha:</span> Fecha</span>
                    <span>{formatDate(date)}</span>
                  </div>
                  <div className="pay-summary-row">
                    <span><span aria-hidden="true">🕐</span> <span className="sr-only">Horario:</span> Horario</span>
                    <span>{time} hs</span>
                  </div>
                </div>

                <div className="pay-summary-total">
                  <span>Total</span>
                  <span className="pay-summary-amount">{money(court.price)}</span>
                </div>

                <button
                  className={`btn-primary pay-confirm ${method === 'mercadopago' ? 'pay-confirm-mp' : ''} ${processing ? 'is-processing' : ''}`}
                  onClick={handlePay}
                  disabled={processing}
                  aria-busy={processing}
                  aria-label={processing ? 'Procesando el pago, por favor esperá' : payLabel}
                >
                  {processing ? 'Procesando…' : payLabel}
                </button>

                <p className="pay-secure-note">
                  <span aria-hidden="true">🔒</span> Pago protegido. Tus datos no se comparten.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  )
}
