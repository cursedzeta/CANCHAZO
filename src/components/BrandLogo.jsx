import { useState, useRef, useLayoutEffect } from 'react'

/**
 * Logo CANCHAZO con la fuente FIFA26 renderizada en SVG.
 *
 * Para respetar las proporciones NATIVAS de la fuente (sin estirar) medimos
 * el ancho real del texto con getBBox() y ajustamos el viewBox a esos límites
 * exactos. Con width:100% / height:auto + preserveAspectRatio, el logo conserva
 * su forma original y SIEMPRE entra completo en su contenedor.
 *
 * variant:
 *   - "fluid"  → ocupa el 100% del ancho del contenedor (hero)
 *   - "header" → alto fijo, ideal para la barra superior
 */
export default function BrandLogo({
  variant = 'fluid',
  color = '#ffffff',
  complejo = false,
  complejoColor,
  complejoSize = 14,
}) {
  const textRef = useRef(null)
  const [viewBox, setViewBox] = useState(null)

  useLayoutEffect(() => {
    let cancelled = false

    const measure = () => {
      if (cancelled || !textRef.current) return
      try {
        const b = textRef.current.getBBox()
        const padX = b.height * 0.04
        const padY = b.height * 0.1
        setViewBox(
          `${b.x - padX} ${b.y - padY} ${b.width + padX * 2} ${b.height + padY * 2}`
        )
      } catch {
        /* getBBox puede fallar si el nodo no está visible; se reintenta al cargar la fuente */
      }
    }

    measure()
    // Re-medir cuando FIFA26 termine de cargar (cambia el ancho real del texto)
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure)
    }

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <span className={`brand brand-${variant}`}>
      {complejo && (
        <span
          className="brand-complejo"
          style={{ color: complejoColor || color, fontSize: complejoSize }}
        >
          COMPLEJO
        </span>
      )}
      <svg
        className="brand-svg"
        viewBox={viewBox || '0 0 900 200'}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="CANCHAZO"
      >
        <text ref={textRef} className="brand-text" x="0" y="0" fill={color}>
          CANCHAZO
        </text>
      </svg>
    </span>
  )
}
