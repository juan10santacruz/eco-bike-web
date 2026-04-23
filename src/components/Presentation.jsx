/**
 * ============================================================================
 * Presentation.jsx — SECCIÓN "QUIÉNES SOMOS"
 * ============================================================================
 * 
 * CONCEPTOS DE REACT USADOS AQUÍ:
 * 
 * 1. Componente "presentacional" (sin estado)
 *    - Este componente NO usa useState ni useEffect.
 *    - Es una función pura que solo retorna JSX.
 *    - Se llaman "componentes presentacionales" o "dumb components".
 *    - Su único trabajo es mostrar información estática.
 * 
 * 2. JSX con múltiples elementos
 *    - Un componente React SOLO puede retornar UN elemento raíz.
 *    - Solución: Envolver todo en un <section> (o <div> o <>Fragment</>).
 * 
 * 3. Embed de video con <iframe>
 *    - Usamos un iframe de YouTube para incrustar el video.
 *    - El atributo "allow" especifica permisos del iframe.
 *    - "allowFullScreen" permite pantalla completa.
 * 
 * ¿POR QUÉ SEPARAR EN COMPONENTES?
 * ----------------------------------
 * Aunque este componente es simple, separarlo tiene ventajas:
 * - Cada archivo tiene UNA responsabilidad (Single Responsibility Principle)
 * - Es más fácil de encontrar y modificar
 * - Se puede reutilizar en otra parte de la app si fuera necesario
 * - El App.jsx queda limpio y legible
 * ============================================================================
 */

import './Presentation.css'

function Presentation() {
  return (
    <section className="presentation" id="presentacion">
      <div className="container">

        {/* ================================================================
            TÍTULO DE LA SECCIÓN
            ================================================================
            Usamos las clases utilitarias "section-title" y "section-subtitle"
            definidas en index.css para mantener consistencia entre secciones.
        */}
        <h2 className="section-title">Quiénes Somos</h2>
        <p className="section-subtitle">
          Hacemos que moverte por la ciudad sea fácil, seguro y súper económico.
        </p>

        {/* ================================================================
            CONTENIDO PRINCIPAL — Layout de 2 columnas
            ================================================================ */}
        <div className="presentation__grid">
          
          {/* Columna izquierda: Texto descriptivo */}
          <div className="presentation__text">
            <h3 className="presentation__heading">
              Tu vida, <span className="neon-text">más simple</span>
            </h3>
            <p className="presentation__paragraph">
              En <strong>Eco Biker</strong> sabemos que necesitas 
              llegar a tiempo a tus clases, salir con amigas y cuidar tu presupuesto. 
              Por eso creamos motos eléctricas diseñadas especialmente para ser 
              ligeras, prácticas y accesibles.
            </p>
            <p className="presentation__paragraph">
              Olvídate de gastar en gasolina o preocuparte por el peso de una moto 
              tradicional. Conecta la batería en casa como si fuera tu celular, 
              y disfruta de moverte libremente con un estilo increíble y sin complicaciones.
            </p>

            {/* Eslogan destacado */}
            <div className="presentation__slogan">
              <span className="presentation__slogan-icon">✨</span>
              <blockquote className="presentation__slogan-text">
                "Muévete a tu ritmo. Ahorra todos los días."
              </blockquote>
            </div>

            {/* Estadísticas rápidas */}
            <div className="presentation__stats">
              <div className="presentation__stat">
                <span className="presentation__stat-number neon-text"></span>
                <span className="presentation__stat-label"></span>
              </div>
              <div className="presentation__stat">
                <span className="presentation__stat-number neon-text"></span>
                <span className="presentation__stat-label"></span>
              </div>
              <div className="presentation__stat">
                <span className="presentation__stat-number neon-text"></span>
                <span className="presentation__stat-label"></span>
              </div>
            </div>
          </div>

          {/* Columna derecha: Video */}
          <div className="presentation__media">
            <div className="presentation__video-wrapper">
              {/* ============================================================
                  IFRAME DE YOUTUBE
                  ============================================================
                  - src: URL de embed de YouTube (diferente a la URL normal)
                  - title: Accesibilidad — describe el contenido del video
                  - allow: Permisos para autoplay, clipboard, etc.
                  - allowFullScreen: Permite pantalla completa
                  - loading="lazy": Carga el iframe solo cuando es visible
              */}
              <iframe
                className="presentation__video"
                src="https://www.youtube.com/embed/VXQOBVJg2Go?rel=0&modestbranding=1"
                title="Eco Biker - El futuro de la movilidad eléctrica"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
            {/* Etiqueta decorativa debajo del video */}
            <p className="presentation__video-caption">
              🎬 Descubre la experiencia Eco Biker
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Presentation
