/**
 * ============================================================================
 * motos.js — DATOS DE LAS MOTOCICLETAS ELÉCTRICAS
 * ============================================================================
 * 
 * Este archivo contiene toda la información de las 3 motos que se muestran
 * en el catálogo. Separar los datos de los componentes es una BUENA PRÁCTICA
 * en React porque:
 * 
 * 1. SEPARACIÓN DE RESPONSABILIDADES: Los componentes se encargan de cómo
 *    se VEN las cosas. Los datos se encargan de QUÉ información hay.
 * 
 * 2. MANTENIBILIDAD: Si necesitas cambiar un precio o agregar una moto,
 *    solo modificas este archivo sin tocar los componentes.
 * 
 * 3. REUTILIZACIÓN: Varios componentes pueden usar estos mismos datos.
 * 
 * 4. ESCALABILIDAD: En el futuro, estos datos podrían venir de una API
 *    o base de datos. La estructura sería la misma.
 * 
 * ESTRUCTURA DE CADA MOTO:
 * - id: Identificador único
 * - name: Nombre del modelo
 * - tagline: Eslogan corto
 * - price: Precio en USD
 * - description: Descripción detallada
 * - specs: Especificaciones técnicas (objeto)
 * - colors: Array de colores disponibles, cada uno con nombre, hex e imagen
 * - defaultColor: Índice del color por defecto
 * ============================================================================
 */

// ============================================================================
// IMPORTACIÓN DE IMÁGENES
// ============================================================================
// En Vite, las imágenes se importan como módulos. Vite procesa cada imagen
// y genera una URL optimizada automáticamente. Esto permite:
// - Optimización automática de imágenes
// - Cache-busting (nombres con hash para evitar caché viejo)
// - Importaciones relativas que funcionan en desarrollo y producción

// Para las motos del catálogo, usaremos URLs de imágenes de alta calidad
// ya que no pudimos generar imágenes personalizadas para cada color.
// En un proyecto real, tendrías las fotos del producto en cada color.

/**
 * Array principal con las 3 motocicletas eléctricas.
 * Exportamos con "export default" para poder importarlo con:
 *   import motosData from './data/motos'
 */
const motosData = [
  {
    // ========================================================================
    // MOTO 1: Eco Campus — Modelo de entrada
    // ========================================================================
    id: 'thunder',
    name: 'Evobike VMP S5',
    tagline: 'Tu primera moto eléctrica',
    price: 999,
    description: `La Evobike VMP S5 es súper ligera y amigable, perfecta si nunca has 
manejado una moto antes. Con un diseño compacto que cabe en cualquier lado, 
es tu aliada ideal para ir a la universidad sin gastar de más. Su batería es 
extraíble, así que puedes cargarla directo en cualquier enchufe de tu casa o depa 
como si fuera tu laptop. ¡Dile adiós al tráfico y al transporte público!`,
    specs: {
      motor: 'Motor de aluminio con cobre de 350 W',
      topSpeed: '30-35 km/h',
      range: '40 km',
      chargeTime: '6-8 horas en enchufe normal',
      weight: '52 kg (Súper ligera)',
      brakes: 'Frenos de tambor delanteros y traseros',
      Amortiguadores: 'Amortiguador de resorte recto 220',
      voltaje: '48V',
      Capacidad: '160 kg',
      Tablero: 'Tablero Digital',
      Neumaticos: 'Neumatico sin camara antipinchazos 14-250',
      Controlador: ' Controlador de 6 tubos',
      Funciones: 'Tres velocidades, claxon, alarma, intermitentes',
    },
    colors: [
      {
        name: 'Negro Stealth',
        hex: '#1a1a1a',
        // Pon tus imágenes en la carpeta public/motos/ de tu proyecto
        image: 'public/motos/evobike_vmp_s5_negro.png',
      },
      {
        name: 'Blanco Ártico',
        hex: '#e8e8e8',
        image: 'public/motos/evobike_vmp_s5_blanco.png',
      },
      {
        name: 'Verde Neón',
        hex: '#39FF14',
        image: 'public/motos/evobike_vmp_s5_verde.png',
      },
    ],
    defaultColor: 0, // Negro Stealth como color por defecto
  },

  {
    // ========================================================================
    // MOTO 2: Eco City — Modelo intermedio
    // ========================================================================
    id: 'storm',
    name: 'Aguila Emove',
    tagline: 'Comodidad para tu día a día',
    price: 1299,
    description: `Si tienes que moverte por toda la ciudad, la Aguila Emove es para ti. 
Tiene un poco más de velocidad y un asiento ultra cómodo con espacio de sobra debajo 
para guardar tu casco o tu mochila de la escuela. Su panel digital es muy intuitivo 
y cuenta con puerto USB para que nunca te quedes sin pila en el celular. Es tan fácil 
de manejar que te sentirás segura desde el primer kilómetro.`,
    specs: {
      motor: 'Motor de cobre puro 350 W',
      topSpeed: '40-49 km/h',
      range: '75 km',
      chargeTime: '6-8 horas en enchufe normal',
      weight: '51.11 kg (Súper ligera)',
      brakes: 'Frenos de tambor delanteros y traseros',
      Amortiguadores: 'Amortiguador de resorte recto 220 con protector',
      voltaje: '48V',
      Capacidad: '200 kg',
      Tablero: 'Tablero Digital LCD con manillar de avión',
      Neumaticos: 'Neumatico sin camara antipinchazos 14-250',
      Controlador: ' Controlador de 6 tubos',
      Funciones: 'Tres velocidades, claxon, alarma, intermitentes',
    },
    colors: [
      {
        name: 'Negro Carbono',
        hex: '#0d0d0d',
        image: 'public/motos/aguila_emove_negro.png',
      },
      {
        name: 'Blanco Perla',
        hex: '#f5f5f0',
        image: 'public/motos/aguila_emove_blanco.png',
      },
      {
        name: 'Verde Eléctrico',
        hex: '#00ff41',
        image: 'public/motos/aguila_emove_verde.png',
      },
    ],
    defaultColor: 0,
  },

  {
    // ========================================================================
    // MOTO 3: Eco Life — Modelo premium
    // ========================================================================
    id: 'phantom',
    name: 'Electrica U1',
    tagline: 'Estilo y libertad total',
    price: 1599,
    description: `La Electrica U1 es nuestra moto más top en diseño y practicidad. 
Cuenta con detalles estéticos increíbles y colores que combinan con tu estilo. 
Además de ser 100% eléctrica y automática, viene con encendido sin llave (Smart Key), 
alarma antirrobo, y un baúl trasero perfecto para llevar tus compras o cosas del gym. 
Ahorra dinero de forma inteligente mientras te ves increíble en cada recorrido.`,
    specs: {
      motor: 'Motor de aluminio con cobre 350 W',
      topSpeed: '30-35 km/h',
      range: '45 km',
      chargeTime: '6-8 horas en enchufe normal',
      weight: '31.4 kg',
      brakes: 'Frenos de tambor delanteros y traseros',
      Amortiguadores: 'Amortiguador de resorte recto 220',
      voltaje: '48V',
      Capacidad: '160 kg',
      Tablero: 'Indicador de nivel de batería, faro tipo burbuja',
      Neumaticos: 'Neumatico sin camara antipinchazos 14-250',
      Controlador: 'Controlador de 6 tubos',
      Funciones: 'Tres velocidades, claxon, doble encendido',
    },
    colors: [
      {
        name: 'Negro Fantasma',
        hex: '#050505',
        image: 'public/motos/electrica_u1_negro.png',
      },
      {
        name: 'Blanco Glaciar',
        hex: '#fafafa',
        image: 'public/motos/electrica_u1_blanco.png',
      },
      {
        name: 'Verde Phantom',
        hex: '#32CD32',
        image: 'public/motos/electrica_u1_verde.png',
      },
    ],
    defaultColor: 0,
  },
]

export default motosData
