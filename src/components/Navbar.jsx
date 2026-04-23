/**
 * ============================================================================
 * Navbar.jsx — COMPONENTE DE NAVEGACIÓN PRINCIPAL
 * ============================================================================
 * 
 * ¿QUÉ ES UN COMPONENTE EN REACT?
 * --------------------------------
 * Un componente es una función de JavaScript que retorna JSX (HTML dentro de JS).
 * Cada componente es una pieza independiente y reutilizable de la interfaz.
 * 
 * CONCEPTOS DE REACT USADOS AQUÍ:
 * 
 * 1. useState: Hook para manejar estado local del componente.
 *    - "Estado" = datos que pueden cambiar y causan un re-renderizado.
 *    - Ejemplo: si el menú móvil está abierto o cerrado.
 * 
 * 2. useEffect: Hook para ejecutar "efectos secundarios".
 *    - Se ejecuta después de que el componente se renderiza.
 *    - Aquí lo usamos para detectar el scroll y cambiar la apariencia del navbar.
 * 
 * 3. JSX: Es la sintaxis que mezcla HTML con JavaScript.
 *    - Se escribe como HTML pero se compila a JavaScript.
 *    - Las llaves {} permiten insertar expresiones JS dentro del JSX.
 *    - className en vez de class (porque class es palabra reservada en JS).
 * 
 * 4. Eventos: onClick, similar a onclick de HTML pero en camelCase.
 * 
 * 5. Renderizado condicional: Cambiar clases CSS según el estado.
 *    - Ejemplo: className={`navbar ${scrolled ? 'scrolled' : ''}`}
 *    - Esto agrega la clase "scrolled" solo si el estado scrolled es true.
 * ============================================================================
 */

import { useState, useEffect } from 'react'
import './Navbar.css'

/**
 * Componente Navbar
 * 
 * Este componente NO recibe props (parámetros del padre).
 * Maneja su propio estado interno para:
 * - Detectar si el usuario hizo scroll (para cambiar apariencia)
 * - Controlar si el menú hamburguesa está abierto en móvil
 */
function Navbar() {
  // ==========================================================================
  // ESTADO LOCAL con useState
  // ==========================================================================
  // useState retorna un array con 2 elementos:
  // [0] = el valor actual del estado
  // [1] = función para actualizar ese estado
  //
  // Usamos "destructuring" para asignar nombres descriptivos:
  // const [nombreEstado, funcionParaCambiarlo] = useState(valorInicial)

  const [scrolled, setScrolled] = useState(false)    // ¿El usuario scrolleó?
  const [menuOpen, setMenuOpen] = useState(false)     // ¿El menú móvil está abierto?

  // ==========================================================================
  // Items del menú de navegación
  // ==========================================================================
  // Definimos los items como un array de objetos para poder recorrerlos
  // con .map() y evitar repetir código HTML.
  const menuItems = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Nosotros', href: '#presentacion' },
    { label: 'Catálogo', href: '#catalogo' },
    { label: 'Contacto', href: '#contacto' },
  ]

  // ==========================================================================
  // EFECTO: Detectar scroll para cambiar apariencia del navbar
  // ==========================================================================
  // useEffect recibe 2 argumentos:
  // 1. Una función (el "efecto" a ejecutar)
  // 2. Un array de dependencias (cuándo volver a ejecutar)
  //
  // Si el array está vacío [], el efecto se ejecuta SOLO una vez (al montar).
  // Si tiene variables [scrolled], se ejecuta cada vez que esa variable cambie.
  //
  // El efecto agrega un "event listener" al scroll de la ventana.
  // Cuando el usuario scrollea más de 50px, activamos el estado "scrolled"
  // para que el navbar se vea más sólido (glassmorphism más fuerte).
  //
  // CLEANUP (limpieza): La función que retornamos al final se ejecuta
  // cuando el componente se "desmonta" (se elimina del DOM). Esto es
  // IMPORTANTE para evitar memory leaks.
  useEffect(() => {
    const handleScroll = () => {
      // window.scrollY = cuántos píxeles ha scrolleado el usuario
      setScrolled(window.scrollY > 50)
    }

    // Agregamos el listener
    window.addEventListener('scroll', handleScroll)

    // Cleanup: removemos el listener cuando el componente se desmonte
    return () => window.removeEventListener('scroll', handleScroll)
  }, []) // Array vacío = ejecutar solo una vez al montar

  // ==========================================================================
  // FUNCIÓN: Manejar clic en un item del menú
  // ==========================================================================
  // Cuando el usuario hace clic en un item del menú:
  // 1. Cerramos el menú móvil (si estaba abierto)
  // 2. El scroll suave lo maneja CSS (scroll-behavior: smooth)
  const handleMenuClick = () => {
    setMenuOpen(false) // Cerrar menú móvil
  }

  // ==========================================================================
  // JSX — Lo que el componente renderiza en pantalla
  // ==========================================================================
  // Notas sobre la sintaxis:
  // - className en vez de class
  // - {expresión JS} para valores dinámicos
  // - Template literals con backticks `` para concatenar clases CSS
  // - onClick={función} para eventos (SIN paréntesis, pasamos la referencia)
  // - .map() para recorrer arrays y generar elementos repetidos
  // - key={valor único} es OBLIGATORIO en listas para que React optimice
  return (
    <nav 
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      id="navbar"
    >
      <div className="navbar__container container">
        {/* ================================================================
            LOGO
            ================================================================
            El logo usa la fuente Orbitron con efecto neón.
            Al hacer clic, scrollea al inicio de la página.
        */}
        <a href="#inicio" className="navbar__logo">
          <span className="navbar__logo-eco">ECO</span>
          <span className="navbar__logo-biker">BIKER</span>
          <span className="navbar__logo-dot">⚡</span>
        </a>

        {/* ================================================================
            MENÚ DE NAVEGACIÓN (Desktop y Mobile)
            ================================================================
            En desktop: se muestra horizontalmente.
            En mobile: se oculta y aparece con el hamburger.
            
            La clase "navbar__menu--open" se agrega condicionalmente
            cuando menuOpen es true.
        */}
        <ul className={`navbar__menu ${menuOpen ? 'navbar__menu--open' : ''}`}>
          {menuItems.map((item) => (
            // .map() recorre el array y crea un <li> por cada item.
            // "key" es obligatorio: React lo usa para identificar cada
            // elemento y optimizar los re-renderizados.
            <li key={item.href} className="navbar__item">
              <a
                href={item.href}
                className="navbar__link"
                onClick={handleMenuClick}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* ================================================================
            BOTÓN HAMBURGUESA (solo visible en móvil)
            ================================================================
            Este botón alterna (toggle) el estado del menú.
            Las 3 barras se animan para formar una X cuando está abierto.
            
            aria-label: Accesibilidad - describe el botón para lectores de pantalla.
        */}
        <button
          className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú de navegación"
          id="menu-toggle"
        >
          <span className="navbar__hamburger-line"></span>
          <span className="navbar__hamburger-line"></span>
          <span className="navbar__hamburger-line"></span>
        </button>
      </div>
    </nav>
  )
}

// ============================================================================
// EXPORTACIÓN DEL COMPONENTE
// ============================================================================
// "export default" permite importar este componente en otros archivos con:
//   import Navbar from './components/Navbar'
//
// Solo puede haber UN export default por archivo.
// Para múltiples exports, se usa "export" (sin default).
export default Navbar
