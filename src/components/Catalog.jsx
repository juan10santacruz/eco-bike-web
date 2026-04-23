/**
 * ============================================================================
 * Catalog.jsx — SECCIÓN DE CATÁLOGO DE MOTOS
 * ============================================================================
 * 
 * CONCEPTOS DE REACT USADOS AQUÍ:
 * 
 * 1. RENDERIZADO DE LISTAS con .map()
 *    - Recorremos el array de motos y creamos un <MotoCard> por cada una.
 *    - SIEMPRE necesitamos un prop "key" único en cada elemento de la lista.
 *    
 *    ¿POR QUÉ ES NECESARIO "key"?
 *    React usa las keys para identificar qué elementos cambiaron, se
 *    agregaron o se eliminaron. Sin keys, React tendría que re-renderizar
 *    TODA la lista cada vez que algo cambie. Con keys, solo actualiza
 *    los elementos que realmente cambiaron.
 * 
 * 2. COMPOSICIÓN DE COMPONENTES
 *    - Catalog es el "padre" de los MotoCard.
 *    - Le pasa datos (moto) y comportamiento (onClick) como props.
 *    
 *    PATRÓN IMPORTANTE: "Lifting State Up"
 *    - El estado "qué moto está seleccionada" NO vive aquí.
 *    - Vive en App.jsx y llega aquí como prop (onSelectMoto).
 *    - Cuando un MotoCard se clickea, llamamos onSelectMoto(moto)
 *      para notificar al padre (App) qué moto fue seleccionada.
 * 
 * 3. PROP DRILLING
 *    - Los datos fluyen: App → Catalog → MotoCard
 *    - Esto se llama "prop drilling" (pasar props nivel por nivel).
 *    - Para apps pequeñas es perfecto. Para apps grandes, se usa
 *      Context API o librerías como Redux/Zustand.
 * ============================================================================
 */

import MotoCard from './MotoCard'
import './Catalog.css'

/**
 * Componente Catalog
 * 
 * @param {Object} props
 * @param {Array} props.motos - Array de objetos con datos de las motos
 * @param {Function} props.onSelectMoto - Función del padre para seleccionar una moto
 */
function Catalog({ motos, onSelectMoto }) {
  return (
    <section className="catalog" id="catalogo">
      <div className="container">
        {/* Título de la sección */}
        <h2 className="section-title">Catálogo</h2>
        <p className="section-subtitle">
          Descubre nuestra línea de motocicletas eléctricas de alto rendimiento
        </p>

        {/* =================================================================
            GRID DE MOTOS
            =================================================================
            Usamos .map() para recorrer el array de motos y crear
            un componente <MotoCard> por cada una.
            
            Desglose del código:
            - motos.map((moto) => ...) → Para cada moto en el array...
            - <MotoCard key={moto.id} → Crea un MotoCard con key único
            - moto={moto} → Pasa los datos de la moto como prop
            - onClick={() => onSelectMoto(moto)} → Al clickear, llama a
              la función del padre pasándole esta moto específica
            
            La arrow function () => onSelectMoto(moto) es necesaria porque
            queremos pasar el objeto 'moto' como argumento. Si escribiéramos
            onClick={onSelectMoto(moto)}, se ejecutaría INMEDIATAMENTE
            al renderizar, no al hacer clic.
        */}
        <div className="catalog__grid">
          {motos.map((moto) => (
            <MotoCard
              key={moto.id}
              moto={moto}
              onClick={() => onSelectMoto(moto)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Catalog
