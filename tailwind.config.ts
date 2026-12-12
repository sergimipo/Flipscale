import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Paleta de marca (Azul Marino)
        brand: {
          50: '#F0F4F8',   // Acentos muy claros
          100: '#D9E2EC',  // Bordes suaves
          500: '#3A506B',  // Azul zafiro (para gráficos en modo oscuro)
          800: '#112240',  // Azul marino medio
          900: '#0A192F',  // Azul marino profundo (principal)
        },
        // Fondos principales
        paper: '#F5F5F0',      // Hueso (fondo principal modo claro)
        paperCard: '#FFFFFF',  // Blanco puro (tarjetas sobre hueso)
        obsidian: '#0D0D0D',   // Obsidiana (fondo principal modo oscuro)
        obsidianCard: '#161616', // Gris carbón (tarjetas en modo oscuro)
        
        // Colores semánticos financieros
        profit: '#10B981',     // Verde esmeralda (ingresos/beneficio)
        expense: '#EF4444',    // Rojo ladrillo (gastos/pérdidas)
        
        // Jerarquía de texto
        text: {
          primary: '#1A1A1A',   // Casi negro (texto principal claro)
          secondary: '#4B5563', // Gris medio (texto secundario)
          dark: '#EAE6DF',      // Hueso (texto principal oscuro)
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        script: ['var(--font-script)', 'cursive'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        // Sombras premium para las tarjetas del dashboard
        card: '0 1px 3px rgba(10, 25, 47, 0.04), 0 4px 12px rgba(10, 25, 47, 0.08)',
        cardDark: '0 1px 3px rgba(0, 0, 0, 0.2), 0 4px 12px rgba(0, 0, 0, 0.4)',
      },
    },
  },
  plugins: [],
};

export default config;