/**
 * ============================================================================
 * main.jsx — PUNTO DE ENTRADA DE LA APLICACIÓN REACT
 * ============================================================================
 * 
 * Este archivo es el PRIMER archivo JavaScript que se ejecuta en nuestra app.
 * Su trabajo es simple pero fundamental:
 * 
 * 1. Importar React y ReactDOM
 * 2. Importar nuestros estilos globales
 * 3. Importar el componente raíz (App)
 * 4. "Montar" (render) la aplicación en el DOM
 * 
 * ¿QUÉ ES ReactDOM.createRoot()?
 * --------------------------------
 * React no manipula el DOM directamente. En su lugar, crea un "árbol virtual"
 * (Virtual DOM) y lo sincroniza con el DOM real de forma eficiente.
 * 
 * createRoot() crea el punto de conexión entre React y el DOM del navegador.
 * Le pasamos el elemento HTML donde queremos que React viva (el div#root).
 * 
 * ¿QUÉ ES StrictMode?
 * --------------------------------
 * StrictMode es un componente de React que NO renderiza nada visible.
 * Solo activa verificaciones adicionales durante el desarrollo:
 * - Detecta efectos secundarios inseguros
 * - Advierte sobre APIs obsoletas
 * - Ejecuta ciertos hooks dos veces para detectar bugs
 * 
 * Solo funciona en modo desarrollo. En producción se ignora completamente.
 * ============================================================================
 */

import { StrictMode } from 'react'      // Importamos StrictMode de React
import { createRoot } from 'react-dom/client'  // Importamos createRoot de ReactDOM
import './index.css'                     // Importamos estilos globales (se aplican a toda la app)
import App from './App.jsx'              // Importamos el componente raíz

// Buscamos el elemento con id="root" en el HTML y creamos la raíz de React ahí
// Luego renderizamos nuestra App envuelta en StrictMode
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
