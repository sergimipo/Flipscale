import Link from 'next/link';
import Reveal from './components/Reveal';

const Logo = () => (
  <span className="flex items-center gap-2">
    <svg width="20" height="20" viewBox="0 0 32 32" fill="none" aria-hidden>
      <path d="M6 26V6h14c3 0 5 2 5 5s-2 5-5 5H14" stroke="#0A192F" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M18 18l8-8M26 10v8h-8" stroke="#0A192F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span className="text-[14px] font-bold tracking-tight text-brand-900">FLIPSCALE</span>
  </span>
);

export default function Landing() {
  return (
    <main className="min-h-screen bg-paper text-brand-900">

      {/* ═══ NAV ═══ */}
      <header className="border-b border-brand-900/10">
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-8 py-5">
          <Reveal direction="down" delay={0}><Logo /></Reveal>
          <div className="hidden items-center gap-10 text-[13px] font-medium text-brand-900/70 md:flex">
            <Reveal delay={100}><Link href="#producto">Producto</Link></Reveal>
            <Reveal delay={200}><Link href="#como">Cómo funciona</Link></Reveal>
            <Reveal delay={300}><Link href="#precios">Precios</Link></Reveal>
          </div>
          <Reveal delay={400}>
            <div className="flex items-center gap-4">
              <Link href="/login" className="text-sm font-medium text-brand-900/80 hover:text-brand-900">Entrar</Link>
              <Link href="/register" className="rounded-md bg-brand-900 px-4 py-2 text-[13px] font-semibold text-paper transition hover:bg-brand-800">
                Crear cuenta
              </Link>
            </div>
          </Reveal>
        </nav>
      </header>

      {/* ═══ HERO EDITORIAL ═══ */}
      <section className="border-b border-brand-900/10">
        <div className="mx-auto max-w-[1400px] px-8 py-20 md:py-32">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-4">
              <Reveal direction="left" delay={100}>
                <span className="font-mono-nums text-xs font-semibold text-brand-900/50">N° 01</span>
                <span className="mt-2 block font-script text-2xl text-brand-900/80">— el sistema operativo de tu reventa</span>
              </Reveal>
            </div>

            <div className="col-span-12 md:col-span-8">
              <Reveal direction="up" delay={200}>
                <h1 className="font-serif text-[52px] leading-[0.95] tracking-tight text-brand-900 md:text-[96px]">
                  Reventa con<br />
                  <span className="italic text-brand-900/90">inteligencia</span>
                  <span className="font-script text-[0.45em] align-top text-brand-900/70">, no con suerte.</span>
                </h1>
              </Reveal>
              
              <Reveal direction="up" delay={400}>
                <div className="mt-10 grid max-w-xl grid-cols-2 gap-x-8 gap-y-3 text-sm text-brand-900/80">
                  <p>Descripciones optimizadas por IA</p>
                  <p>Limpieza de metadatos EXIF</p>
                  <p>Atajos de iOS para registrar ventas</p>
                  <p>Dashboard financiero en tiempo real</p>
                </div>
              </Reveal>

              <Reveal direction="up" delay={600}>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Link href="/register" className="rounded-md bg-brand-900 px-6 py-3 text-sm font-semibold text-paper transition hover:bg-brand-800">
                    Empezar gratis →
                  </Link>
                  <Link href="#como" className="text-sm font-medium text-brand-900 underline underline-offset-4 decoration-brand-900/30 hover:decoration-brand-900">
                    Ver cómo funciona
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ DATOS REALES ═══ */}
      <section className="border-b border-brand-900/10 bg-paper">
        <div className="mx-auto max-w-[1400px] px-8 py-24">
          <Reveal direction="up">
            <div className="mb-12 flex items-end justify-between">
              <div>
                <span className="font-mono-nums text-xs font-semibold text-brand-900/50">N° 02</span>
                <h2 className="font-serif mt-3 text-4xl tracking-tight text-brand-900 md:text-5xl">
                  Tus números, <span className="italic">claros.</span>
                </h2>
              </div>
            </div>
          </Reveal>

          <Reveal direction="up" delay={200}>
            <div className="overflow-hidden rounded-lg border border-brand-900/10 bg-white">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-brand-900/10 text-xs font-semibold uppercase tracking-wider text-brand-900/50">
                    <th className="px-6 py-4">Métrica</th>
                    <th className="px-6 py-4 font-mono-nums">Este mes</th>
                    <th className="px-6 py-4 font-mono-nums">Mes anterior</th>
                    <th className="px-6 py-4 font-mono-nums">Δ</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {[
                    ['Facturación total', '4.820,00 €', '3.940,00 €', '+22,3%'],
                    ['Beneficio neto', '1.935,40 €', '1.512,20 €', '+28,0%'],
                    ['Ticket medio', '23,40 €', '21,80 €', '+7,3%'],
                  ].map(([m, a, b, d]) => (
                    <tr key={m} className="border-b border-brand-900/5 last:border-0">
                      <td className="px-6 py-5 font-medium text-brand-900">{m}</td>
                      <td className="px-6 py-5 font-mono-nums font-semibold text-brand-900">{a}</td>
                      <td className="px-6 py-5 font-mono-nums text-brand-900/60">{b}</td>
                      <td className="px-6 py-5 font-mono-nums font-semibold text-profit">{d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══ PRODUCTO ═══ */}
      <section id="producto" className="border-b border-brand-900/10 bg-obsidian text-paper">
        <div className="mx-auto max-w-[1400px] px-8 py-24">
          <div className="grid grid-cols-12 gap-8">
            <Reveal direction="left" className="col-span-12 md:col-span-5">
              <span className="font-mono-nums text-xs font-semibold text-paper/50">N° 03</span>
              <h2 className="font-serif mt-3 text-4xl tracking-tight md:text-6xl">
                Cuatro herramientas,<br />
                <span className="italic">una sola app.</span>
              </h2>
            </Reveal>

            <div className="col-span-12 md:col-span-7">
              <div className="divide-y divide-paper/10">
                {[
                  { n: '01', t: 'Descripciones IA', d: 'Optimizadas para conversión. Tono, keywords y estructura por plataforma.' },
                  { n: '02', t: 'Limpieza EXIF', d: 'Metadatos eliminados. Publica duplicados en Vinted sin riesgo de shadowban.' },
                  { n: '03', t: 'Atajos iOS', d: 'Registra ingresos, gastos e impuestos en un toque desde el móvil.' },
                  { n: '04', t: 'Dashboard financiero', d: 'Facturación, beneficio, ticket medio y qué producto vende más.' },
                ].map((f, i) => (
                  <Reveal key={f.n} direction="right" delay={i * 100} className="grid grid-cols-12 gap-4 py-8">
                    <span className="col-span-2 font-mono-nums text-sm font-semibold text-paper/40">{f.n}</span>
                    <div className="col-span-10">
                      <h3 className="font-serif text-2xl text-paper">{f.t}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-paper/70">{f.d}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ PRECIOS ═══ */}
      <section id="precios" className="border-b border-brand-900/10 bg-paper">
        <div className="mx-auto max-w-[1400px] px-8 py-24">
          <div className="grid grid-cols-12 gap-8">
            <Reveal direction="up" className="col-span-12 md:col-span-6">
              <span className="font-mono-nums text-xs font-semibold text-brand-900/50">N° 04</span>
              <h2 className="font-serif mt-3 text-4xl tracking-tight text-brand-900 md:text-6xl">
                Un pago.<br />
                <span className="italic">Tuyo para siempre.</span>
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-brand-900/70">
                Sin suscripciones. Sin "plan pro" a los 3 meses. Compras la licencia,
                la app es tuya, y las actualizaciones vienen incluidas.
              </p>
            </Reveal>

            <Reveal direction="up" delay={200} className="col-span-12 md:col-span-6 md:pl-12">
              <div className="border-t border-brand-900/10 pt-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono-nums font-serif text-7xl text-brand-900">5€</span>
                  <span className="text-sm text-brand-900/60">pago único</span>
                </div>
                <ul className="mt-10 space-y-4 text-sm text-brand-900/80">
                  {['Descripciones IA ilimitadas', 'Limpieza de metadatos EXIF', 'Atajos de iOS para ingresos y gastos', 'Dashboard con gráficos y métricas'].map((x) => (
                    <li key={x} className="flex items-start gap-3">
                      <span className="mt-0.5 font-serif text-lg text-brand-900">✓</span>
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/register" className="mt-10 inline-flex rounded-md bg-brand-900 px-6 py-3 text-sm font-semibold text-paper transition hover:bg-brand-800">
                  Comprar licencia →
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══ CTA FINAL ═══ */}
      <section className="bg-obsidian text-paper">
        <div className="mx-auto max-w-[1400px] px-8 py-24">
          <Reveal direction="up">
            <div className="grid grid-cols-12 items-end gap-8">
              <div className="col-span-12 md:col-span-8">
                <h2 className="font-serif text-5xl leading-[0.95] tracking-tight md:text-7xl">
                  Escala tu reventa<br />
                  <span className="italic">con precisión.</span>
                </h2>
              </div>
              <div className="col-span-12 md:col-span-4 md:text-right">
                <Link href="/register" className="inline-flex rounded-md bg-paper px-6 py-3 text-sm font-semibold text-brand-900 transition hover:bg-white">
                  Crear cuenta gratis →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="bg-obsidian text-paper">
        <div className="mx-auto max-w-[1400px] px-8 py-12">
          <div className="flex flex-col items-center justify-between gap-4 border-t border-paper/10 pt-8 md:flex-row">
            <Logo />
            <p className="text-xs text-paper/40">© {new Date().getFullYear()} Flipscale. Hecho con cuidado.</p>
          </div>
        </div>
      </footer>

    </main>
  );
}