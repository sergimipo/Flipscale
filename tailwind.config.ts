import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F0F4F8',
          100: '#D9E2EC',
          500: '#3A506B',
          800: '#112240',
          900: '#0A192F',
        },
        paper: '#F5F5F0',
        paperCard: '#FFFFFF',
        obsidian: '#0D0D0D',
        obsidianCard: '#161616',
        profit: '#10B981',
        expense: '#EF4444',
        text: {
          primary: '#1A1A1A',
          secondary: '#4B5563',
          dark: '#EAE6DF',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        script: ['var(--font-script)', 'cursive'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(10, 25, 47, 0.04), 0 4px 12px rgba(10, 25, 47, 0.08)',
        cardDark: '0 1px 3px rgba(0, 0, 0, 0.2), 0 4px 12px rgba(0, 0, 0, 0.4)',
      },
    },
  },
  plugins: [],
};

export default config;