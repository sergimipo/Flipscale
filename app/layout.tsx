// app/layout.tsx
import type { Metadata } from 'next';
import { Inter, Instrument_Serif, Caveat } from 'next/font/google';
import './globals.css';
import BottomNav from './components/BottomNav';

// Inter: UI y cuerpo de texto (sans-serif limpia y profesional)
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600', '700'],
});

// Instrument Serif: Titulares editoriales (serif cuadrada elegante)
const serif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400'],
});

// Caveat: Acentos tipo lettering/handwritten para toques humanos
const script = Caveat({
  subsets: ['latin'],
  variable: '--font-script',
  weight: ['500', '600'],
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0A192F', // Azul marino para la barra de estado del móvil
};

export const metadata: Metadata = {
  title: 'Flipscale — Reventa con inteligencia',
  description:
    'Flipscale convierte cada venta y cada gasto en decisiones. Beneficio real por plataforma, en tiempo real, sin hojas de cálculo. Para revendedores de Vinted, Wallapop y Etsy.',
  manifest: '/manifest.json',
  icons: { icon: '/icon.svg', apple: '/icon-192.png' },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Flipscale',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${inter.variable} ${serif.variable} ${script.variable} font-sans bg-paper text-brand-900 antialiased`}
      >
        {/* Script para evitar parpadeo de fondo al cargar en modo oscuro */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var t = localStorage.getItem('fs-theme');
                  document.documentElement.style.backgroundColor = t === 'light' ? '#F5F5F0' : '#0D0D0D';
                } catch (e) {
                  document.documentElement.style.backgroundColor = '#F5F5F0';
                }
              })();
            `,
          }}
        />
        {children}
        <BottomNav />
      </body>
    </html>
  );
}