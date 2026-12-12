// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import BottomNav from './components/BottomNav';

// Cargamos Inter con varios pesos para tener flexibilidad sin necesitar otra fuente
const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter',
  weight: ['400', '500', '600', '700'] 
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0A192F', // Azul marino para la barra de estado del móvil
};

export const metadata: Metadata = {
  title: 'Flipscale — Gestión profesional para revendedores',
  description: 'Optimiza tus anuncios, elimina metadatos y controla tu P&L (Pérdidas y Ganancias) con precisión financiera.',
  manifest: '/manifest.json',
  icons: { icon: '/icon.svg', apple: '/icon-192.png' },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent', // Se verá genial sobre obsidiana o azul marino
    title: 'Flipscale',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} font-sans bg-paper text-text-primary antialiased`}>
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