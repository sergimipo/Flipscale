// app/page.js
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import HorizontalScroll from '@/components/HorizontalScroll';
import InteractiveDashboard from '@/components/InteractiveDashboard';

const Logo = () => (
  <span className="flex items-center gap-2">
    <svg width="22" height="22" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 26V6h14" stroke="#0A192F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 16h10" stroke="#0A192F" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M18 14l6-6M24 8v6h-6" stroke="#0A192F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <span className="text-[15px] font-bold tracking-tight text-brand-900">FLIPSCALE</span>
  </span>
);

export default function Landing() {
  return (
    <main className="min-h-screen bg-paper text-brand-900">

      {/* ═══ NAV ═══ */}
      <header className="border-b border-brand-900/10 bg-paper/80 backdrop-blur-md sticky top-0 z-50">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
          <div className="animate-entry-down" style={{ animationDelay: '0ms' }}>
            <Logo />
          </div>
          <div className="animate-entry-down" style={{ animationDelay: '100ms' }}>
            <div className="flex items-center gap-8">
              <Link href="/login" className="text-sm font-medium text-text-secondary hover:text-brand-900 transition">Entrar</Link>
              <Link href="/register" className="rounded-md bg-brand-900 px-5 py-2.5 text-sm font-semibold text-paper hover:bg-brand-800 transition">
                Empezar
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* ═══ HERO ═══ */}
      <section className="mx-auto max-w-7xl px-8 pt-16 pb-12 md:pt-24 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Columna izquierda: texto */}
          <div>
            <div className="animate-entry-down" style={{ animationDelay: '100ms' }}>
              <p className="text-lg font-medium text-text-secondary tracking-wide">— EL SISTEMA OPERATIVO DE TU REVENTA</p>
            </div>

            <div className="animate-entry-right" style={{ animationDelay: '300ms' }}>
              <h1 className="mt-6 font-serif text-[56px] leading-[0.9] tracking-tight text-brand-900 md:text-[88px]">
                Reventa con<br />
                <span className="italic text-brand-800">inteligencia.</span>
              </h1>
            </div>

            <div className="animate-entry-up" style={{ animationDelay: '500ms' }}>
              <p className="mt-8 max-w-lg text-lg leading-relaxed text-text-primary md:text-xl">
                Descripciones IA, limpieza de metadatos, atajos de iOS y un dashboard financiero. Todo en una sola app.
              </p>
            </div>

            <div className="animate-entry-up" style={{ animationDelay: '700ms' }}>
              <div className="mt-10 flex items-center gap-6">
                <Link href="/register" className="rounded-md bg-brand-900 px-8 py-4 text-base font-semibold text-paper hover:bg-brand-800 transition shadow-lg shadow-brand-900/20">
                  Empezar gratis →
                </Link>
              </div>
            </div>
          </div>

          {/* Columna derecha: dashboard interactivo */}
          <div className="animate-entry-up" style={{ animationDelay: '900ms' }}>
            <InteractiveDashboard />
          </div>

        </div>
      </section>

      {/* ═══ SCROLL HORIZONTAL: Producto + Precio ═══ */}
      <HorizontalScroll>
        
        {/* SLIDE 1: Producto */}
        <section className="w-screen flex-shrink-0 border-t border-brand-900/10 bg-paper">
          <div className="mx-auto max-w-7xl px-8 py-32 h-full flex flex-col justify-center min-h-screen">
            <Reveal direction="from-left">
              <p className="text-lg font-bold text-brand-900 tracking-wide">01 — PRODUCTO</p>
              <h2 className="mt-6 font-serif text-5xl tracking-tight text-brand-900 md:text-7xl">
                Cuatro herramientas, <span className="italic text-brand-800">una app.</span>
              </h2>
            </Reveal>

            <div className="mt-20 divide-y divide-brand-900/10 border-y border-brand-900/10">
              {[
                { n: '01', t: 'Descripciones IA', d: 'Optimizadas para conversión en cada plataforma.' },
                { n: '02', t: 'Limpieza EXIF', d: 'Publica duplicados en Vinted sin riesgo de shadowban.' },
                { n: '03', t: 'Atajos iOS', d: 'Registra ingresos y gastos en un toque desde el móvil.' },
                { n: '04', t: 'Dashboard financiero', d: 'Facturación, beneficio y ticket medio en tiempo real.' },
              ].map((f, i) => (
                <Reveal key={f.n} direction={i % 2 === 0 ? 'from-right' : 'from-left'} delay={i * 100} className="grid grid-cols-12 gap-6 py-12">
                  <span className="col-span-2 text-lg font-bold text-brand-900/40 font-mono-nums">{f.n}</span>
                  <div className="col-span-10">
                    <h3 className="font-serif text-3xl text-brand-900 md:text-4xl">{f.t}</h3>
                    <p className="mt-4 text-lg leading-relaxed text-text-primary md:text-xl">{f.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SLIDE 2: Precio */}
        <section className="w-screen flex-shrink-0 border-t border-brand-900/10 bg-paper">
          <div className="mx-auto max-w-7xl px-8 py-32 h-full flex flex-col justify-center min-h-screen">
            <div className="grid grid-cols-12 gap-12">
              <Reveal direction="from-left" className="col-span-12 md:col-span-7">
                <p className="text-lg font-bold text-brand-900 tracking-wide">02 — PRECIO</p>
                <h2 className="mt-6 font-serif text-5xl tracking-tight text-brand-900 md:text-7xl">
                  Un pago. <span className="italic text-brand-800">Para siempre.</span>
                </h2>
                <p className="mt-8 max-w-lg text-xl leading-relaxed text-text-primary">
                  Sin suscripciones. Compras la licencia y la app es tuya, con actualizaciones incluidas.
                </p>
              </Reveal>

              <Reveal direction="from-right" delay={200} className="col-span-12 md:col-span-5 flex flex-col justify-end">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono-nums font-serif text-8xl text-brand-900 md:text-9xl">5€</span>
                  <span className="text-lg font-medium text-text-secondary">pago único</span>
                </div>
                <Link href="/register" className="mt-12 inline-flex w-fit rounded-md bg-brand-900 px-8 py-4 text-base font-semibold text-paper hover:bg-brand-800 transition shadow-lg shadow-brand-900/20">
                  Comprar licencia →
                </Link>
              </Reveal>
            </div>
          </div>
        </section>

      </HorizontalScroll>

      {/* ═══ CTA FINAL ═══ */}
      <section className="border-t border-brand-900/10 bg-obsidian text-paper">
        <div className="mx-auto max-w-7xl px-8 py-40 text-center">
          <Reveal direction="up">
            <h2 className="font-serif text-6xl leading-[0.95] tracking-tight text-paper md:text-8xl">
              Escala tu reventa<br />
              <span className="italic text-brand-500">con precisión.</span>
            </h2>
            <Link href="/register" className="mt-16 inline-flex rounded-md bg-paper px-8 py-4 text-base font-semibold text-brand-900 hover:bg-white transition">
              Crear cuenta gratis →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="bg-obsidian text-paper">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-10 border-t border-paper/10">
          <Logo />
          <p className="text-sm text-paper/60">© {new Date().getFullYear()} Flipscale</p>
        </div>
      </footer>

    </main>
  );
}