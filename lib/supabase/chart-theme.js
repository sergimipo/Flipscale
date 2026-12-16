// Paleta estricta del dashboard de la landing. No se añade ningún color fuera de esta.
export const CHART = {
  revenue: '#0A192F', // facturación / ingresos
  orders:  '#3A506B', // ventas / movimientos
  profit:  '#10B981', // beneficio (solo positivo)
  expense: '#EF4444', // gastos / pérdidas
  neutral: '#3A506B', // "otra" plataforma
  axis:    '#4B5563', // texto de ejes
  grid:    '#0A192F', // líneas de rejilla (usar con strokeOpacity baja)
};

// Color por plataforma, coherente con la paleta (sin inventar tonos)
export const PLATFORM = {
  vinted:   '#0A192F',
  wallapop: '#3A506B',
  etsy:     '#10B981',
  otra:     '#4B5563',
};

// Genera el id de gradiente único para el área (como el del hero)
export const gradId = (key) => `fs-grad-${key}`;