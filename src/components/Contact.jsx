/**
 * ============================================================================
 * Contact.jsx — SECCIÓN DE CONTACTO Y FOOTER
 * ============================================================================
 * 
 * CONCEPTOS DE REACT USADOS AQUÍ:
 * 
 * 1. SVG INLINE EN JSX
 *    - En lugar de importar archivos de imagen para los íconos sociales,
 *      usamos SVGs directamente en el JSX.
 *    
 *    ¿POR QUÉ SVG INLINE?
 *    - Son escalables sin perder calidad (vectoriales)
 *    - Se pueden estilizar con CSS (color, tamaño, hover effects)
 *    - No requieren peticiones HTTP adicionales
 *    - Son más ligeros que archivos de imagen
 * 
 * 2. ATRIBUTOS HTML EN JSX
 *    - En JSX, algunos atributos HTML cambian de nombre:
 *      class → className
 *      for → htmlFor
 *      tabindex → tabIndex
 *    
 *    - Los atributos SVG también cambian a camelCase:
 *      fill-rule → fillRule
 *      stroke-width → strokeWidth
 *      viewBox sigue igual (ya es camelCase)
 * 
 * 3. LINKS EXTERNOS
 *    - target="_blank" → Abre en nueva pestaña
 *    - rel="noopener noreferrer" → Seguridad: evita que la nueva pestaña
 *      tenga acceso a window.opener de nuestra página.
 * ============================================================================
 */

import './Contact.css'

function Contact() {
  // ==========================================================================
  // DATOS DE REDES SOCIALES
  // ==========================================================================
  // Definimos las redes sociales como un array para poder recorrerlo con .map()
  // En un proyecto real, reemplazarías los "#" con URLs reales.
  const socialLinks = [
    {
      name: 'Instagram',
      url: 'https://instagram.com/ecobiker',
      // SVG path del ícono de Instagram
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="contact__icon-svg">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      ),
    },
    {
      name: 'WhatsApp',
      url: 'https://wa.me/1234567890',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="contact__icon-svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      ),
    },
    {
      name: 'Facebook',
      url: 'https://facebook.com/ecobiker',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="contact__icon-svg">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
    },
  ]

  return (
    <section className="contact" id="contacto">
      {/* Línea decorativa superior con brillo */}
      <div className="contact__glow-line"></div>

      <div className="container">
        <h2 className="section-title">Contacto</h2>
        <p className="section-subtitle">
          ¿Lista para dar el primer paso hacia tu nueva libertad? Escríbenos, nos encantaría asesorarte.
        </p>

        {/* ================================================================
            GRID DE CONTACTO — 2 columnas
            ================================================================ */}
        <div className="contact__grid">
          
          {/* Columna izquierda: Redes sociales */}
          <div className="contact__social">
            <h3 className="contact__heading">Seamos amigas</h3>
            <p className="contact__text">
              Síguenos en nuestras redes para ver tips de manejo, nuevas promociones 
              y unirte a nuestra comunidad de chicas Eco Biker.
            </p>
            <div className="contact__social-links">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__social-link"
                  aria-label={`Visitar ${social.name}`}
                  id={`social-${social.name.toLowerCase()}`}
                >
                  <span className="contact__icon-wrapper">
                    {social.icon}
                  </span>
                  <span className="contact__social-name">{social.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Columna derecha: Email */}
          <div className="contact__email-section">
            <h3 className="contact__heading">Pide info sin compromiso</h3>
            <p className="contact__text">
              ¿Tienes dudas sobre qué modelo es mejor para ti o quieres saber 
              nuestros planes de pago? ¡Mándanos un mensajito!
            </p>
            <a 
              href="mailto:contacto@ecobiker.com" 
              className="contact__email-link"
              id="contact-email"
            >
              <span className="contact__email-icon">✉</span>
              <span className="contact__email-address">contacto@ecobiker.com</span>
            </a>
            <div className="contact__schedule">
              <p className="contact__schedule-text">
                📍 Horario de atención: Lun - Sáb, 9:00 AM - 6:00 PM
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================
          FOOTER — Copyright
          ================================================================ */}
      <footer className="contact__footer">
        <div className="container">
          <div className="contact__footer-content">
            <p className="contact__copyright">
              © {new Date().getFullYear()} Eco Biker. Todos los derechos reservados.
            </p>
            <p className="contact__footer-tagline">
              ✨ Muévete a tu ritmo. Ahorra todos los días.
            </p>
          </div>
        </div>
      </footer>
    </section>
  )
}

export default Contact
