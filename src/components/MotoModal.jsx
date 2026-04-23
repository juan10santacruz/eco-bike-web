/**
 * ============================================================================
 * MotoModal.jsx — MODAL DE DETALLES DE MOTOCICLETA
 * ============================================================================
 * 
 * Este es el componente más INTERACTIVO de toda la aplicación.
 * Se abre al hacer clic en una tarjeta del catálogo y muestra:
 * - Imagen grande de la moto
 * - Selector de colores (cambia la imagen dinámicamente)
 * - Descripción completa
 * - Especificaciones técnicas
 * 
 * CONCEPTOS AVANZADOS DE REACT USADOS AQUÍ:
 * 
 * 1. RENDERIZADO CONDICIONAL
 *    - El modal solo se renderiza si hay una moto seleccionada.
 *    - if (!moto) return null → No renderiza nada
 *    - Este patrón es MUY común: "si no hay datos, no muestres nada".
 * 
 * 2. ESTADO DERIVADO DEL PADRE
 *    - El estado "¿qué moto está abierta?" vive en el PADRE (App.jsx).
 *    - El modal recibe ese dato como prop.
 *    - Esto se llama "lifting state up" (elevar el estado).
 *    
 *    ¿POR QUÉ?
 *    Porque tanto Catalog como MotoModal necesitan saber qué moto 
 *    está seleccionada. Si el estado viviera en Catalog, MotoModal
 *    no tendría acceso. Al elevarlo a App (padre de ambos), 
 *    ambos componentes pueden acceder al dato.
 * 
 * 3. ESTADO LOCAL + SINCRONIZACIÓN CON PROPS
 *    - selectedColor es estado LOCAL del modal.
 *    - Se "resetea" cuando cambia la moto seleccionada.
 *    - Usamos useEffect para sincronizar estado local con props.
 * 
 * 4. MANEJO DE EVENTOS DEL TECLADO
 *    - Cerramos el modal con la tecla Escape.
 *    - Esto mejora la accesibilidad y la experiencia de usuario.
 * 
 * 5. PREVENIR SCROLL DEL FONDO
 *    - Cuando el modal está abierto, bloqueamos el scroll del body.
 *    - Lo restauramos al cerrar o desmontar el componente.
 * ============================================================================
 */

import { useState, useEffect } from 'react'
import './MotoModal.css'

/**
 * Componente MotoModal
 * 
 * @param {Object} props
 * @param {Object|null} props.moto - Datos de la moto seleccionada (null si no hay)
 * @param {Function} props.onClose - Función para cerrar el modal
 */
function MotoModal({ moto, onClose }) {
  // ==========================================================================
  // ESTADO LOCAL: Color seleccionado
  // ==========================================================================
  // Índice del color actualmente seleccionado.
  // Empieza en el color por defecto de la moto (defaultColor).
  const [selectedColor, setSelectedColor] = useState(0)

  // ==========================================================================
  // EFECTO: Sincronizar estado local cuando cambia la moto
  // ==========================================================================
  // Cuando el usuario abre una moto diferente, necesitamos resetear
  // el color seleccionado al color por defecto de esa nueva moto.
  //
  // ¿POR QUÉ useEffect Y NO SIMPLEMENTE useState?
  // Porque useState solo establece el valor INICIAL una vez.
  // Si el componente se re-renderiza con una moto diferente,
  // useState NO actualiza el valor. useEffect sí lo hace.
  useEffect(() => {
    if (moto) {
      setSelectedColor(moto.defaultColor)
    }
  }, [moto]) // Se ejecuta cada vez que "moto" cambie

  // ==========================================================================
  // EFECTO: Cerrar con tecla Escape
  // ==========================================================================
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }

    // Solo agregar el listener si hay una moto (modal abierto)
    if (moto) {
      window.addEventListener('keydown', handleKeyDown)
    }

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [moto, onClose])

  // ==========================================================================
  // EFECTO: Bloquear scroll del body cuando el modal está abierto
  // ==========================================================================
  useEffect(() => {
    if (moto) {
      // Guardamos el valor actual de overflow
      const originalOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden' // Bloquear scroll

      // Cleanup: restaurar scroll al cerrar
      return () => {
        document.body.style.overflow = originalOverflow
      }
    }
  }, [moto])

  // ==========================================================================
  // RENDERIZADO CONDICIONAL
  // ==========================================================================
  // Si no hay moto seleccionada, el modal no se muestra.
  // "return null" en React significa "no renderizar nada".
  if (!moto) return null

  // Datos del color actualmente seleccionado
  const currentColor = moto.colors[selectedColor]

  // Formatear precio
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(moto.price)

  // Convertir el objeto de specs en un array para recorrerlo con .map()
  // Object.entries convierte { motor: '5kW', range: '120km' }
  // en [['motor', '5kW'], ['range', '120km']]
  const specsLabels = {
    motor: 'Motor',
    battery: 'Batería',
    range: 'Autonomía',
    topSpeed: 'Vel. Máxima',
    chargeTime: 'Carga',
    weight: 'Peso',
    brakes: 'Frenos',
    suspension: 'Suspensión',
  }

  return (
    // =======================================================================
    // BACKDROP — Fondo oscuro detrás del modal
    // =======================================================================
    // Al hacer clic en el backdrop (fuera del modal), se cierra.
    // Esto es una convención UX muy extendida.
    <div className="modal-backdrop" onClick={onClose} id="modal-backdrop">
      {/* ====================================================================
          CONTENIDO DEL MODAL
          ====================================================================
          onClick con e.stopPropagation() evita que el clic dentro del modal
          se propague al backdrop y cierre el modal accidentalmente.
          
          ¿QUÉ ES EVENT PROPAGATION?
          En HTML, los eventos "suben" (bubbling) desde el elemento clickeado
          hasta sus padres. Si haces clic en un botón dentro del modal,
          el clic sube al modal → al backdrop → cierra el modal.
          stopPropagation() detiene esa propagación.
      */}
      <div 
        className="modal" 
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label={`Detalles de ${moto.name}`}
      >
        {/* Botón para cerrar */}
        <button 
          className="modal__close" 
          onClick={onClose}
          aria-label="Cerrar modal"
          id="modal-close"
        >
          ✕
        </button>

        {/* ================================================================
            LAYOUT PRINCIPAL DEL MODAL — 2 columnas
            ================================================================ */}
        <div className="modal__body">
          
          {/* ============================================================
              COLUMNA IZQUIERDA: Imagen + Selector de Color
              ============================================================ */}
          <div className="modal__left">
            {/* Contenedor de imagen con transición y fondo dinámico */}
            <div className="modal__image-container">
              {/* Fondo desenfocado dinámico igual que en el carrusel y tarjetas */}
              <div 
                className="modal__image-bg" 
                style={{ backgroundImage: `url(${currentColor.image})` }}
              ></div>

              <img
                src={currentColor.image}
                alt={`${moto.name} en color ${currentColor.name}`}
                className="modal__image"
                // key={selectedColor} fuerza a React a crear un nuevo elemento
                // <img> cada vez que cambia el color, lo que permite
                // la animación de fade-in.
                key={selectedColor}
              />
              {/* Nombre del color actual */}
              <span className="modal__color-label">{currentColor.name}</span>
            </div>

            {/* ===========================================================
                SELECTOR DE COLORES
                ===========================================================
                Cada "swatch" (muestra de color) es un botón clickeable.
                Al seleccionar un color, se actualiza selectedColor,
                lo que cambia la imagen automáticamente (React re-renderiza).
            */}
            <div className="modal__colors">
              <span className="modal__colors-title">Colores disponibles:</span>
              <div className="modal__color-swatches">
                {moto.colors.map((color, idx) => (
                  <button
                    key={idx}
                    className={`modal__color-swatch ${idx === selectedColor ? 'modal__color-swatch--active' : ''}`}
                    style={{ backgroundColor: color.hex }}
                    onClick={() => setSelectedColor(idx)}
                    title={color.name}
                    aria-label={`Seleccionar color ${color.name}`}
                    id={`color-swatch-${idx}`}
                  >
                    {/* Checkmark para el color activo */}
                    {idx === selectedColor && <span className="modal__color-check">✓</span>}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ============================================================
              COLUMNA DERECHA: Información detallada
              ============================================================ */}
          <div className="modal__right">
            {/* Nombre y precio */}
            <div className="modal__header">
              <h2 className="modal__name">{moto.name}</h2>
              <span className="modal__tagline">{moto.tagline}</span>
              <span className="modal__price">{formattedPrice}</span>
            </div>

            {/* Descripción */}
            <div className="modal__description">
              <h3 className="modal__section-title">Descripción</h3>
              <p className="modal__text">{moto.description}</p>
            </div>

            {/* ============================================================
                ESPECIFICACIONES TÉCNICAS
                ============================================================
                Recorremos Object.entries(moto.specs) para generar una fila
                por cada especificación.
                
                Object.entries() convierte un objeto en un array de pares
                [clave, valor]. Ejemplo:
                { motor: '5kW' } → [['motor', '5kW']]
            */}
            <div className="modal__specs">
              <h3 className="modal__section-title">Especificaciones Técnicas</h3>
              <div className="modal__specs-grid">
                {Object.entries(moto.specs).map(([key, value]) => (
                  <div key={key} className="modal__spec-item">
                    <span className="modal__spec-label">
                      {specsLabels[key] || key}
                    </span>
                    <span className="modal__spec-value">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MotoModal
