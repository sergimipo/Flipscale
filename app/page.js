// app/page.js
import Link from 'next/link';
import Reveal from '@/components/Reveal';

const Logo = () => (
  <span className="flex items-center gap-2">
    <svg width="18" height="18" viewBox="0 0 32 32" fill="none" aria-hidden>
      <path d="M6 26V6h14c3 0 5 2 5 5s-2 5-5 5H14" stroke="#0A192F" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M18 18l8-8M26 10v8h-8" stroke="#0A192F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span className="text-[13px] font-bold tracking-tight text-brand-900">FLIPSCALE</span>
  </span>
);

export default function Landing() {
  return (
    <main className="min-h-screen bg-paper text-brand-900">

      {/* NAV */}
      <header className="border-b border-brand-900/10">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Reveal direction="down"><Logo /></Reveal>
          <Reveal direction="down" delay={100}>
            <div className="flex items-center gap-6">
              <Link href="/login" className="text-[13px] font-medium text-brand-900/70 hover:text-brand-900">Entrar</Link>
              <Link href="/register" className="rounded-md bg-brand-900 px-4 py-2 text-[13px] font-semibold text-paper hover:bg-brand-800">
                Empezar
              </Link>
            </div>
          </Reveal>
        </nav>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-5xl px-6 pt-32 pb-24 md:pt-44 md:pb-32">
        <Reveal direction="up">
          <p className="text-[13px] font-medium text-brand-900/50">— el sistema operativo de tu reventa</p>
        </Reveal>
        <Reveal direction="up" delay={100}>
          <h1 className="mt-6 font-serif text-[52px] leading-[1.05] tracking-tight text-brand-900 md:text-[88px]">
            Reventa con<br />
            <span className="italic">inteligencia.</span>
          </h1>
        </Reveal>
        <Reveal direction="up" delay={200}>
          <p className="mt-8 max-w-lg text-[15px] leading-relaxed text-brand-900/70">
            Descripciones IA, limpieza de metadatos, atajos de iOS y un dashboard financiero. Todo en una sola app.
          </p>
        </Reveal>
        <Reveal direction="up" delay={300}>
          <div className="mt-10 flex items-center gap-4">
            <Link href="/register" className="rounded-md bg-brand-900 px-5 py-2.5 text-[13px] font-semibold text-paper hover:bg-brand-800">
              Empezar gratis →
            </Link>
          </div>
        </Reveal>
      </section>

      {/* PRODUCTO */}
      <section id="producto" className="border-t border-brand-900/10">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <Reveal direction="up">
            <p className="text-[13px] font-medium text-brand-900/50">01 — Producto</p>
            <h2 className="mt-4 font-serif text-4xl tracking-tight text-brand-900 md:text-5xl">
              Cuatro herramientas, <span className="italic">una app.</span>
            </h2>
          </Reveal>

          <div className="mt-16 divide-y divide-brand-900/10 border-y border-brand-900/10">
            {[
              { n: '01', t: 'Descripciones IA', d: 'Optimizadas para conversión en cada plataforma.' },
              { n: '02', t: 'Limpieza EXIF', d: 'Publica duplicados en Vinted sin riesgo de shadowban.' },
              { n: '03', t: 'Atajos iOS', d: 'Registra ingresos y gastos en un toque desde el móvil.' },
              { n: '04', t: 'Dashboard financiero', d: 'Facturación, beneficio y ticket medio en tiempo real.' },
            ].map((f, i) => (
              <Reveal key={f.n} direction="up" delay={i * 80} className="grid grid-cols-12 gap-4 py-8">
                <span className="col-span-2 text-[13px] font-medium text-brand-900/40">{f.n}</span>
                <div className="col-span-10">
                  <h3 className="font-serif text-2xl text-brand-900">{f.t}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-brand-900/70">{f.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PRECIO */}
      <section id="precios" className="border-t border-brand-900/10">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <div className="grid grid-cols-12 gap-8">
            <Reveal direction="up" className="col-span-12 md:col-span-7">
              <p className="text-[13px] font-medium text-brand-900/50">02 — Precio</p>
              <h2 className="mt-4 font-serif text-4xl tracking-tight text-brand-900 md:text-5xl">
                Un pago. <span className="italic">Para siempre.</span>
              </h2>
              <p className="mt-6 max-w-md text-[14px] leading-relaxed text-brand-900/70">
                Sin suscripciones. Compras la licencia y la app es tuya, con actualizaciones incluidas.
              </p>
            </Reveal>

            <Reveal direction="up" delay={150} className="col-span-12 md:col-span-5">
              <div className="flex items-baseline gap-2">
                <span className="font-mono-nums font-serif text-6xl text-brand-900">5€</span>
                <span className="text-[13px] text-brand-900/60">pago único</span>
              </div>
              <Link href="/register" className="mt-10 inline-flex rounded-md bg-brand-900 px-5 py-2.5 text-[13px] font-semibold text-paper hover:bg-brand-800">
                Comprar licencia →
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="border-t border-brand-900/10 bg-obsidian text-paper">
        <div className="mx-auto max-w-5xl px-6 py-32 text-center">
          <Reveal direction="up">
            <h2 className="font-serif text-5xl leading-[1.05] tracking-tight md:text-6xl">
              Escala tu reventa<br />
              <span className="italic">con precisión.</span>
            </h2>
            <Link href="/register" className="mt-10 inline-flex rounded-md bg-paper px-5 py-2.5 text-[13px] font-semibold text-brand-900 hover:bg-white">
              Crear cuenta gratis →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-obsidian text-paper">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-8 border-t border-paper/10">
          <Logo />
          <p className="text-[12px] text-paper/40">© {new Date().getFullYear()} Flipscale</p>
        </div>
      </footer>

    </main>
  );
}