// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // NUEVA PALETA FLIPSCALE
        brand: {
          50: '#F0F4F8',   // Azul marino muy claro (fondos de acento)
          100: '#D9E2EC',
          500: '#3A506B',  // Azul zafiro (para gráficos en modo oscuro)
          800: '#112240',  // Azul marino profundo (botones, textos principales modo claro)
          900: '#0A192F',  // Azul marino casi negro (encabezados, modo oscuro acentos)
        },
        paper: '#F5F5F0',  // COLOR HUESO (Fondo principal modo claro)
        paperCard: '#FFFFFF', // Blanco puro para tarjetas sobre el hueso
        obsidian: '#0D0D0D', // COLOR OBSIDIANA (Fondo principal modo oscuro)
        obsidianCard: '#161616', // Gris carbón para tarjetas en modo oscuro
        
        // Colores semánticos financieros (más elegantes que el verde/rojo neón)
        profit: '#10B981',   // Verde esmeralda profesional
        expense: '#EF4444',  // Rojo ladrillo suave
        text: {
          primary: '#1A1A1A',   // Casi negro, más suave para leer sobre hueso
          secondary: '#4B5563', // Gris medio para descripciones
          dark: '#EAE6DF',      // Color hueso usado como texto en modo oscuro
        }
      },
      fontFamily: {
        // Compromiso total con Inter para máxima legibilidad y seriedad
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        // Sombra más sutil y "premium" para las tarjetas del dashboard
        card: '0 1px 3px rgba(10, 25, 47, 0.04), 0 4px 12px rgba(10, 25, 47, 0.08)',
        cardDark: '0 1px 3px rgba(0, 0, 0, 0.2), 0 4px 12px rgba(0, 0, 0, 0.4)',
      },
    },
  },
  plugins: [],
};

export default config;