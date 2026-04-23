/**
 * ============================================================================
 * App.jsx — COMPONENTE RAÍZ DE LA APLICACIÓN
 * ============================================================================
 * 
 * Este es el componente más IMPORTANTE de la aplicación React.
 * Es como el "director de orquesta" que:
 * 
 * 1. Importa todos los componentes de las secciones
 * 2. Importa los datos de las motos
 * 3. Maneja el estado global (qué moto está seleccionada para el modal)
 * 4. Compone toda la página ensamblando las secciones en orden
 * 
 * ARQUITECTURA DE LA APP:
 * 
 *   App (componente raíz)
 *   ├── Navbar        → Barra de navegación fija
 *   ├── Hero           → Carrusel de imágenes (sección Inicio)
 *   ├── Presentation   → Quiénes somos + video
 *   ├── Catalog        → Grid de motos
 *   │   └── MotoCard   → Tarjeta individual (×3)
 *   ├── MotoModal      → Modal de detalles (se muestra/oculta)
 *   └── Contact        → Redes sociales + footer
 * 
 * 
 * CONCEPTO CLAVE: "LIFTING STATE UP" (Elevar el Estado)
 * ======================================================
 * 
 * ¿POR QUÉ el estado del modal vive aquí y no en Catalog o MotoModal?
 * 
 * Porque AMBOS componentes necesitan saber qué moto está seleccionada:
 * - Catalog necesita poder CAMBIAR la moto seleccionada (al hacer clic)
 * - MotoModal necesita LEER qué moto mostrar
 * 
 * Regla de React: El estado debe vivir en el ancestro común más cercano
 * de todos los componentes que lo necesitan.
 * 
 * En este caso, App es el padre de ambos, así que el estado vive aquí.
 * 
 *   App (tiene el estado: selectedMoto)
 *   ├── Catalog → recibe onSelectMoto (función para cambiar el estado)
 *   └── MotoModal → recibe selectedMoto (el dato) y onClose (para cerrar)
 * 
 * 
 * FLUJO COMPLETO DE INTERACCIÓN:
 * ==============================
 * 
 * 1. Usuario hace clic en un MotoCard dentro de Catalog
 * 2. MotoCard ejecuta onClick → llama a onSelectMoto(moto)
 * 3. onSelectMoto actualiza selectedMoto en App (setSelectedMoto)
 * 4. App se re-renderiza con el nuevo estado
 * 5. MotoModal recibe la moto seleccionada como prop y se muestra
 * 6. Usuario hace clic en cerrar → onClose() → setSelectedMoto(null)
 * 7. MotoModal recibe null → return null → desaparece
 * ============================================================================
 */

import { useState } from 'react'

// ============================================================================
// IMPORTACIÓN DE COMPONENTES
// ============================================================================
// Cada componente es un archivo separado que exportamos con "export default".
// Los importamos con la sintaxis: import NombreComponente from './ruta'
//
// En React, la convención es que los componentes empiecen con MAYÚSCULA.
// Esto es obligatorio: React diferencia entre componentes (<Navbar />) 
// y elementos HTML (<nav>) por la primera letra.
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Presentation from './components/Presentation'
import Catalog from './components/Catalog'
import MotoModal from './components/MotoModal'
import Contact from './components/Contact'
import WhatsAppButton from './components/WhatsAppButton'

// ============================================================================
// IMPORTACIÓN DE DATOS
// ============================================================================
// Los datos de las motos están separados de los componentes.
// Esto facilita el mantenimiento y una futura migración a una API.
import motosData from './data/motos'

/**
 * Componente App — Raíz de la aplicación
 * 
 * No recibe props porque es el componente del nivel más alto.
 * Toda la configuración y datos se manejan internamente.
 */
function App() {
  // ==========================================================================
  // ESTADO: Moto seleccionada para el modal
  // ==========================================================================
  // selectedMoto puede ser:
  // - null → No hay moto seleccionada, modal cerrado
  // - {objeto moto} → Modal abierto mostrando esa moto
  //
  // useState(null) → El valor inicial es null (modal cerrado al inicio)
  const [selectedMoto, setSelectedMoto] = useState(null)

  // ==========================================================================
  // FUNCIONES para manejar el modal
  // ==========================================================================
  
  /**
   * Abre el modal con la moto seleccionada.
   * Se pasa a Catalog → MotoCard como callback.
   * @param {Object} moto - El objeto con los datos de la moto
   */
  const handleSelectMoto = (moto) => {
    setSelectedMoto(moto)
  }

  /**
   * Cierra el modal estableciendo selectedMoto a null.
   * Se pasa a MotoModal para el botón de cerrar.
   */
  const handleCloseModal = () => {
    setSelectedMoto(null)
  }

  // ==========================================================================
  // RENDERIZADO — Composición de todas las secciones
  // ==========================================================================
  // Nota: En JSX, cada componente se escribe como un tag HTML autocierre: <Componente />
  // Los props se pasan como atributos: <Componente prop1={valor} prop2={valor} />
  //
  // El orden de los componentes aquí determina el orden visual en la página.
  return (
    <>
      {/* ====================================================================
          FRAGMENT (<> </>)
          ====================================================================
          En React, un componente solo puede retornar UN elemento raíz.
          Fragment (<> </>) permite agrupar múltiples elementos sin agregar
          un div extra al DOM. Es invisible en el HTML final.
          
          Sin Fragment necesitaríamos:
            <div>
              <Navbar />
              <Hero />
              ...
            </div>
          
          Con Fragment:
            <>
              <Navbar />
              <Hero />
              ...
            </>
          
          Ambos funcionan, pero Fragment es más limpio.
      */}

      {/* Barra de navegación — siempre visible (position: fixed) */}
      <Navbar />

      {/* Contenido principal de la página */}
      <main>
        {/* Sección 1: Carrusel de inicio */}
        <Hero />

        {/* Sección 2: Quiénes somos + video */}
        <Presentation />

        {/* Sección 3: Catálogo de motos */}
        {/* 
          Le pasamos 2 props a Catalog:
          - motos: el array con los datos de las 3 motos
          - onSelectMoto: la función que se ejecutará cuando se seleccione una moto
        */}
        <Catalog 
          motos={motosData} 
          onSelectMoto={handleSelectMoto} 
        />

        {/* Sección 4: Contacto y footer */}
        <Contact />
      </main>

      {/* ====================================================================
          MODAL — Se renderiza condicionalmente
          ====================================================================
          El modal siempre está en el JSX, pero MotoModal internamente
          hace: if (!moto) return null
          
          Esto significa que cuando selectedMoto es null, React no renderiza
          nada para este componente. Cuando selectedMoto tiene un valor,
          se muestra el modal con la información de esa moto.
      */}
      <MotoModal 
        moto={selectedMoto} 
        onClose={handleCloseModal} 
      />

      {/* Botón flotante de WhatsApp — siempre visible */}
      <WhatsAppButton />
    </>
  )
}

export default App
