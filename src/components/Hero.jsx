/**
 * ============================================================================
 * Hero.jsx — COMPONENTE DEL CARRUSEL PRINCIPAL (SECCIÓN INICIO)
 * ============================================================================
 * 
 * Este componente muestra un carrusel de imágenes a pantalla completa
 * con transiciones suaves y avance automático.
 * 
 * CONCEPTOS DE REACT USADOS AQUÍ:
 * 
 * 1. useState — Para rastrear qué imagen está visible.
 * 
 * 2. useEffect — Para el temporizador de avance automático.
 *    IMPORTANTE: Cuando usamos setInterval/setTimeout en useEffect,
 *    SIEMPRE debemos limpiarlos en el cleanup para evitar memory leaks.
 * 
 * 3. useCallback — Hook de optimización que "memoriza" una función.
 *    Sin useCallback, la función se recrea en cada renderizado.
 *    Con useCallback, React reutiliza la misma referencia de función
 *    a menos que sus dependencias cambien.
 *    Esto es útil cuando la función se pasa como dependencia a useEffect.
 * 
 * 4. Renderizado de listas con .map() — Generamos las imágenes y
 *    los puntos de navegación recorriendo un array.
 * 
 * 5. Estilos dinámicos inline — Usamos style={{}} para mover las
 *    imágenes según el índice actual (transform: translateX).
 * 
 * ¿CÓMO FUNCIONA EL CARRUSEL?
 * ----------------------------
 * - Todas las imágenes están en una fila horizontal (flex, nowrap).
 * - Solo se ve una a la vez gracias a overflow: hidden en el contenedor.
 * - Para cambiar de imagen, movemos toda la fila con transform: translateX.
 * - El porcentaje de movimiento depende del índice: -100% × índice.
 * ============================================================================
 */

import { useState, useEffect, useCallback } from 'react'
import './Hero.css'

// ============================================================================
// IMPORTACIÓN DE IMÁGENES DEL CARRUSEL
// ============================================================================
// En Vite, importar una imagen nos da su URL procesada.
// Esto es necesario porque en producción, Vite renombra los archivos
// con un hash para cache-busting.
import hero1 from '../assets/hero/hero1.png'
import hero2 from '../assets/hero/hero2.png'
import hero3 from '../assets/hero/hero3.png'
import hero4 from '../assets/hero/hero4.png'
import hero5 from '../assets/hero/hero5.png'
import hero6 from '../assets/hero/hero6.png'

// Array con todas las imágenes y sus textos alternativos
const heroImages = [
  { src: hero1, alt: 'Moto eléctrica futurista en ciudad nocturna' },
  { src: hero2, alt: 'Moto eléctrica a alta velocidad en túnel' },
  { src: hero3, alt: 'Moto eléctrica en showroom moderno' },
  { src: hero4, alt: 'Silueta de moto eléctrica al atardecer' },
  { src: hero5, alt: 'Detalle de motor eléctrico con luces LED' },
  { src: hero6, alt: 'Dos motos eléctricas en garage futurista' },
]

function Hero() {
  // ==========================================================================
  // ESTADO: Índice de la imagen actualmente visible
  // ==========================================================================
  const [currentSlide, setCurrentSlide] = useState(0)

  // ==========================================================================
  // FUNCIÓN: Avanzar a la siguiente imagen
  // ==========================================================================
  // useCallback memoriza esta función para que no se recree en cada render.
  // El operador % (módulo) hace que después de la última imagen, vuelva a la primera.
  // Ejemplo: si hay 6 imágenes y estamos en la 5 (índice 5):
  //   (5 + 1) % 6 = 0 → vuelve a la primera imagen
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length)
  }, [])

  // ==========================================================================
  // EFECTO: Avance automático cada 4 segundos
  // ==========================================================================
  // setInterval ejecuta una función repetidamente cada X milisegundos.
  // Es CRUCIAL limpiar el interval cuando el componente se desmonte,
  // de lo contrario seguiría ejecutándose en segundo plano (memory leak).
  useEffect(() => {
    const timer = setInterval(nextSlide, 4000) // Cada 4 segundos

    // Cleanup: se ejecuta al desmontar el componente
    return () => clearInterval(timer)
  }, [nextSlide]) // Dependencia: nextSlide (es estable gracias a useCallback)

  // ==========================================================================
  // RENDERIZADO
  // ==========================================================================
  return (
    <section className="hero" id="inicio">
      {/* ==================================================================
          TRACK DEL CARRUSEL
          ==================================================================
          Este div contiene todas las imágenes en fila.
          Se mueve horizontalmente con transform: translateX.
          
          El estilo inline calcula la posición basándose en currentSlide:
          - Slide 0: translateX(0%)     → primera imagen visible
          - Slide 1: translateX(-100%)  → segunda imagen visible
          - Slide 2: translateX(-200%)  → tercera imagen visible
          etc.
      */}
      <div 
        className="hero__track"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {heroImages.map((image, index) => (
          <div key={index} className="hero__slide">
            {/* Fondo desenfocado dinámico para rellenar los espacios vacíos estéticamente */}
            <div 
              className="hero__slide-bg" 
              style={{ backgroundImage: `url(${image.src})` }}
            ></div>
            
            <img 
              src={image.src} 
              alt={image.alt}
              className="hero__image"
              loading={index === 0 ? 'eager' : 'lazy'}
            />
            {/* Overlay oscuro para que el texto sea legible sobre la imagen */}
            <div className="hero__overlay"></div>
          </div>
        ))}
      </div>

      {/* ==================================================================
          CONTENIDO SUPERPUESTO (texto + botón)
          ==================================================================
          Posicionado con position: absolute sobre el carrusel.
          Siempre visible sin importar qué imagen esté mostrándose.
      */}
      <div className="hero__content">
        <p className="hero__subtitle animate-in">Tu compañera ideal</p>
        <h1 className="hero__title">
          <span className="hero__title-eco">ECO</span>
          <span className="hero__title-biker">BIKER</span>
        </h1>
        <p className="hero__description">
          Motos eléctricas económicas, ligeras y muy fáciles de manejar. 
          Ahorra tiempo y dinero en cada viaje hacia el campus o el trabajo.
        </p>
        <a href="#catalogo" className="btn-primary hero__cta">
          <span>Ver Catálogo</span>
          <span className="hero__cta-arrow">→</span>
        </a>
      </div>

      {/* ==================================================================
          PUNTOS DE NAVEGACIÓN (dots)
          ==================================================================
          Permiten saltar directamente a una imagen específica.
          El punto activo tiene un estilo diferente (clase --active).
      */}
      <div className="hero__dots">
        {heroImages.map((_, index) => (
          <button
            key={index}
            className={`hero__dot ${index === currentSlide ? 'hero__dot--active' : ''}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Ir a imagen ${index + 1}`}
            id={`hero-dot-${index}`}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero
