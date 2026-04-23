/**
 * ============================================================================
 * MotoCard.jsx — TARJETA INDIVIDUAL DE MOTOCICLETA
 * ============================================================================
 * 
 * CONCEPTOS DE REACT USADOS AQUÍ:
 * 
 * 1. PROPS (Propiedades)
 *    - Props son los datos que un componente PADRE pasa a un HIJO.
 *    - Son como los parámetros de una función.
 *    - Son de SOLO LECTURA: el hijo NO puede modificarlas.
 *    - Se reciben como un objeto en el primer argumento de la función.
 *    
 *    Ejemplo de uso:
 *      <MotoCard moto={datos} onClick={función} />
 *    
 *    Dentro del componente:
 *      function MotoCard({ moto, onClick }) { ... }
 *    
 *    Esto se llama "destructuring" del objeto props.
 * 
 * 2. FORMATEO DE NÚMEROS
 *    - Usamos Intl.NumberFormat para dar formato al precio.
 *    - Ejemplo: 4999 → "4,999"
 *    - Esto respeta la localización del usuario.
 * 
 * 3. COMPOSICIÓN DE COMPONENTES
 *    - MotoCard es un componente "hijo" que será usado dentro de Catalog.
 *    - Catalog le pasa los datos de cada moto como props.
 *    - Este patrón se llama "composición" y es fundamental en React.
 * 
 * FLUJO DE DATOS EN REACT (Unidireccional):
 *    App → Catalog → MotoCard
 *    (padre) → (hijo) → (nieto)
 *    Los datos SIEMPRE fluyen de arriba hacia abajo a través de props.
 * ============================================================================
 */

import { useState } from 'react'
import './MotoCard.css'

function MotoCard({ moto, onClick }) {
  // Estado local para manejar qué color se está previsualizando en la tarjeta
  const [activeColorIdx, setActiveColorIdx] = useState(moto.defaultColor)
  
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(moto.price)

  const activeImage = moto.colors[activeColorIdx].image

  return (
    <article 
      className="moto-card" 
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') onClick() }}
      aria-label={`Ver detalles de ${moto.name}`}
      id={`moto-card-${moto.id}`}
    >
      {/* Contenedor de la imagen con el efecto cinemático */}
      <div className="moto-card__image-wrapper">
        {/* Fondo desenfocado dinámico igual que en el carrusel */}
        <div 
          className="moto-card__image-bg" 
          style={{ backgroundImage: `url(${activeImage})` }}
        ></div>

        <img
          src={activeImage}
          alt={moto.name}
          className="moto-card__image"
          loading="lazy"
        />
        <span className="moto-card__badge">{moto.tagline}</span>
        <div className="moto-card__hover-overlay">
          <span className="moto-card__hover-text">Ver detalles</span>
          <span className="moto-card__hover-icon">→</span>
        </div>
      </div>

      <div className="moto-card__info">
        <h3 className="moto-card__name">{moto.name}</h3>
        
        <div className="moto-card__specs-preview">
          <span className="moto-card__spec">
            <span className="moto-card__spec-icon">⚡</span>
            {moto.specs.range}
          </span>
          <span className="moto-card__spec">
            <span className="moto-card__spec-icon">🏎️</span>
            {moto.specs.topSpeed}
          </span>
        </div>

        <div className="moto-card__footer">
          <span className="moto-card__price">{formattedPrice}</span>
          <div className="moto-card__colors">
            {moto.colors.map((color, idx) => (
              <span
                key={idx}
                className={`moto-card__color-dot ${idx === activeColorIdx ? 'moto-card__color-dot--active' : ''}`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
                // Al pasar el mouse o hacer clic, cambiamos la imagen de la tarjeta
                onMouseEnter={() => setActiveColorIdx(idx)}
                onClick={(e) => { 
                  e.stopPropagation(); // Evita que se abra el modal al tocar el color
                  setActiveColorIdx(idx); 
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

export default MotoCard
