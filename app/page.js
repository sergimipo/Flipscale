import Link from 'next/link';
import Reveal from '@/components/Reveal';
import HorizontalScroll from '@/components/HorizontalScroll';
import InteractiveDashboard from '@/components/InteractiveDashboard';

// Logo con currentColor: hereda el color del contexto (azul en claro, blanco en oscuro)
const Logo = ({ className = '' }) => (
  <span className={`flex items-center gap-2.5 ${className}`}>
    <svg width="28" height="28" viewBox="410 410 420 420" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(0,1254) scale(0.1,-0.1)" fill="currentColor" stroke="none">
        <path d="M6890 8200 c-12 -7 -16 -40 -20 -157 l-5 -148 -530 -6 c-499 -5 -535 -7 -611 -27 -363 -95 -682 -326 -896 -649 -133 -199 -227 -424 -187 -448 5 -4 58 22 117 58 287 174 522 267 807 320 115 21 145 22 710 22 l590 0 3 -204 c4 -293 9 -296 238 -138 416 287 820 571 832 585 6 9 12 31 12 49 0 37 26 16 -400 325 -539 390 -594 428 -620 428 -14 0 -32 -5 -40 -10z"/>
        <path d="M5645 6965 c-55 -36 -127 -83 -160 -104 -33 -22 -134 -87 -225 -147 -91 -59 -264 -172 -385 -252 -121 -79 -224 -152 -229 -162 -22 -48 -10 -58 471 -385 258 -175 505 -345 550 -377 83 -59 114 -69 149 -44 17 13 19 30 22 205 l4 190 486 3 c487 4 487 4 582 30 145 39 244 81 364 153 218 131 372 286 509 513 52 86 113 220 123 270 10 50 -15 50 -98 -1 -171 -104 -320 -165 -521 -217 -232 -59 -276 -61 -897 -58 l-555 3 -5 213 c-5 229 -6 232 -60 232 -14 0 -70 -29 -125 -65z"/>
        <path d="M4575 6019 c-3 -19 -5 -304 -3 -634 l3 -600 24 -52 c13 -29 41 -69 63 -89 79 -71 63 -69 558 -69 431 0 446 1 490 21 60 28 126 98 145 153 12 34 15 94 15 261 l0 216 -127 82 c-71 45 -234 152 -363 238 -596 395 -756 498 -776 502 -19 3 -24 -1 -29 -29z"/>
      </g>
    </svg>
    <span className="text-[15px] font-bold tracking-tight">FLIPSCALE</span>
  </span>
);

export default function Landing() {
  return (
    <main className="min-h-screen bg-paper text-brand-900">

      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-brand-900/10 bg-paper/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
          <div className="animate-entry-down text-brand-900"><Logo /></div>
          <div className="animate-entry-down" style={{ animationDelay: '100ms' }}>
            <div className="flex items-center gap-8">
              <Link href="/login" className="text-sm font-medium text-text-secondary hover:text-brand-900 transition">Entrar</Link>
              <Link href="/register" className="rounded-md bg-brand-900 px-5 py-2.5 text-sm font-semibold text-paper hover:bg-brand-800 transition">Empezar</Link>
            </div>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-8 pt-16 pb-28 md:pt-24 md:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="animate-entry-down" style={{ animationDelay: '100ms' }}>
              <p className="text-lg font-medium text-text-secondary tracking-wide">— EL SISTEMA OPERATIVO DE TU REVENTA</p>
            </div>
            <div className="animate-entry-right" style={{ animationDelay: '300ms' }}>
              <h1 className="mt-6 font-serif text-[52px] leading-[0.9] tracking-tight text-brand-900 md:text-[84px]">
                Reventa con<br /><span className="italic text-brand-800">inteligencia.</span>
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
          <div className="animate-entry-up" style={{ animationDelay: '900ms' }}>
            <InteractiveDashboard />
          </div>
        </div>
      </section>

      {/* SCROLL HORIZONTAL */}
      <HorizontalScroll>
        <section className="w-screen flex-shrink-0 border-t border-brand-900/10 bg-paper">
          <div className="mx-auto flex h-full max-w-7xl flex-col justify-center px-8 py-12">
            <Reveal direction="from-left">
              <p className="text-base font-bold tracking-wide text-brand-900">01 — PRODUCTO</p>
              <h2 className="mt-4 font-serif text-4xl tracking-tight text-brand-900 md:text-6xl">
                Cuatro herramientas, <span className="italic text-brand-800">una app.</span>
              </h2>
            </Reveal>
            <div className="mt-10 divide-y divide-brand-900/10 border-y border-brand-900/10">
              {[
                { n: '01', t: 'Descripciones IA', d: 'Optimizadas para conversión en cada plataforma.' },
                { n: '02', t: 'Limpieza EXIF', d: 'Publica duplicados en Vinted sin riesgo de shadowban.' },
                { n: '03', t: 'Atajos iOS', d: 'Registra ingresos y gastos en un toque desde el móvil.' },
                { n: '04', t: 'Dashboard financiero', d: 'Facturación, beneficio y ticket medio en tiempo real.' },
              ].map((f, i) => (
                <Reveal key={f.n} direction={i % 2 === 0 ? 'from-right' : 'from-left'} delay={i * 80} className="grid grid-cols-12 gap-6 py-6">
                  <span className="col-span-2 font-mono-nums text-base font-bold text-brand-900/40">{f.n}</span>
                  <div className="col-span-10">
                    <h3 className="font-serif text-2xl text-brand-900 md:text-3xl">{f.t}</h3>
                    <p className="mt-2 text-base leading-relaxed text-text-primary md:text-lg">{f.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="w-screen flex-shrink-0 border-t border-brand-900/10 bg-paper">
          <div className="mx-auto flex h-full max-w-7xl flex-col justify-center px-8 py-12">
            <div className="grid grid-cols-12 gap-12">
              <Reveal direction="from-left" className="col-span-12 md:col-span-7">
                <p className="text-base font-bold tracking-wide text-brand-900">02 — PRECIO</p>
                <h2 className="mt-4 font-serif text-4xl tracking-tight text-brand-900 md:text-6xl">
                  Un pago. <span className="italic text-brand-800">Para siempre.</span>
                </h2>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-text-primary">
                  Sin suscripciones. Compras la licencia y la app es tuya, con actualizaciones incluidas.
                </p>
              </Reveal>
              <Reveal direction="from-right" delay={200} className="col-span-12 flex flex-col justify-end md:col-span-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono-nums font-serif text-7xl text-brand-900 md:text-8xl">5€</span>
                  <span className="text-base font-medium text-text-secondary">pago único</span>
                </div>
                <Link href="/register" className="mt-8 inline-flex w-fit rounded-md bg-brand-900 px-8 py-4 text-base font-semibold text-paper hover:bg-brand-800 transition shadow-lg shadow-brand-900/20">
                  Comprar licencia →
                </Link>
              </Reveal>
            </div>
          </div>
        </section>
      </HorizontalScroll>

      {/* CTA FINAL */}
      <section className="border-t border-brand-900/10 bg-obsidian text-paper">
        <div className="mx-auto max-w-7xl px-8 py-32 text-center">
          <Reveal direction="up">
            <h2 className="font-serif text-5xl leading-[0.95] tracking-tight text-paper md:text-7xl">
              Escala tu reventa<br /><span className="italic text-brand-500">con precisión.</span>
            </h2>
            <Link href="/register" className="mt-12 inline-flex rounded-md bg-paper px-8 py-4 text-base font-semibold text-brand-900 hover:bg-white transition">
              Crear cuenta gratis →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* FOOTER — colores corregidos para legibilidad */}
      <footer className="bg-obsidian">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-10 border-t border-paper/15">
          <Logo className="text-paper" />
          <p className="text-sm font-medium text-paper/80">© {new Date().getFullYear()} Flipscale</p>
        </div>
      </footer>

    </main>
  );
}