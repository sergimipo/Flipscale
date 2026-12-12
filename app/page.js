import Link from 'next/link';

const Logo = () => (
  <span className="flex items-center gap-2">
    <svg width="22" height="22" viewBox="0 0 32 32" fill="none" aria-hidden>
      <path d="M6 26V6h14c3 0 5 2 5 5s-2 5-5 5H14" stroke="#0A192F" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M18 18l8-8M26 10v8h-8" stroke="#0A192F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span className="text-[15px] font-bold tracking-tight text-brand-900">FLIPSCALE</span>
  </span>
);

export default function Landing() {
  return (
    <main className="min-h-screen bg-paper text-brand-900">

      {/* ═══ NAV ═══ */}
      <header className="border-b border-brand-900/10">
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-8 py-5">
          <Logo />
          <div className="hidden items-center gap-10 text-[13px] font-medium text-brand-900/70 md:flex">
            <Link href="#producto">Producto</Link>
            <Link href="#como">Cómo funciona</Link>
            <Link href="#precios">Precios</Link>
            <Link href="#faq">FAQ</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-brand-900/80 hover:text-brand-900">Entrar</Link>
            <Link href="/register" className="rounded-full bg-brand-900 px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-brand-800">
              Crear cuenta
            </Link>
          </div>
        </nav>
      </header>

      {/* ═══ HERO EDITORIAL ASIMÉTRICO ═══ */}
      <section className="border-b border-brand-900/10">
        <div className="mx-auto max-w-[1400px] px-8 py-16 md:py-24">
          <div className="grid grid-cols-12 gap-8">
            {/* Columna izquierda: número + badge */}
            <div className="col-span-12 md:col-span-4">
              <div className="flex items-start gap-4">
                <span className="font-mono-nums text-xs font-semibold text-brand-900/50">N° 01</span>
                <span className="font-script text-2xl text-brand-900/80">— para revendedores serios</span>
              </div>
              <div className="mt-12 hidden space-y-6 md:block">
                <p className="text-sm leading-relaxed text-brand-900/70">
                  Flipscale no es otra app más. Es el sistema que usan revendedores
                  que ya no quieren perder horas en hojas de cálculo.
                </p>
                <div className="flex items-center gap-3 border-t border-brand-900/10 pt-6">
                  <div className="h-8 w-8 rounded-full bg-brand-900/10" />
                  <div>
                    <p className="text-xs font-semibold text-brand-900">Sergi M.</p>
                    <p className="text-xs text-brand-900/60">+2.400 ventas en Vinted</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Columna derecha: titular grande serif */}
            <div className="col-span-12 md:col-span-8">
              <h1 className="font-serif text-[56px] leading-[0.95] tracking-tight text-brand-900 md:text-[104px]">
                Reventa con<br />
                <span className="italic text-brand-900/90">inteligencia</span>
                <span className="font-script text-[0.5em] align-top text-brand-900/70">, no con suerte.</span>
              </h1>
              <div className="mt-10 grid max-w-xl grid-cols-2 gap-x-8 gap-y-3 text-sm text-brand-900/80">
                <p>Descripciones optimizadas por IA</p>
                <p>Limpieza de metadatos EXIF</p>
                <p>Atajos de iOS para registrar ventas</p>
                <p>Dashboard financiero en tiempo real</p>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link href="/register" className="rounded-full bg-brand-900 px-7 py-3.5 text-sm font-semibold text-paper transition hover:bg-brand-800">
                  Empezar gratis →
                </Link>
                <Link href="#como" className="text-sm font-medium text-brand-900 underline underline-offset-4 decoration-brand-900/30 hover:decoration-brand-900">
                  Ver cómo funciona
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ DATOS REALES (tabla editorial, no tarjetas) ═══ */}
      <section className="border-b border-brand-900/10 bg-paper">
        <div className="mx-auto max-w-[1400px] px-8 py-20">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <span className="font-mono-nums text-xs font-semibold text-brand-900/50">N° 02</span>
              <h2 className="font-serif mt-3 text-4xl tracking-tight text-brand-900 md:text-5xl">
                Tus números, <span className="italic">claros.</span>
              </h2>
            </div>
            <p className="hidden max-w-xs text-sm text-brand-900/70 md:block">
              Lo que ves en tu dashboard nada más entrar. Sin humo.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-brand-900/10 bg-white">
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
                  ['Unidades vendidas', '206', '181', '+13,8%'],
                  ['Margen medio', '40,1%', '38,4%', '+1,7pp'],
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
        </div>
      </section>

      {/* ═══ PRODUCTO (grid asimétrico) ═══ */}
      <section id="producto" className="border-b border-brand-900/10 bg-obsidian text-paper">
        <div className="mx-auto max-w-[1400px] px-8 py-24">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-5">
              <span className="font-mono-nums text-xs font-semibold text-paper/50">N° 03</span>
              <h2 className="font-serif mt-3 text-4xl tracking-tight md:text-6xl">
                Cuatro herramientas,<br />
                <span className="italic">una sola app.</span>
              </h2>
              <p className="mt-8 max-w-sm text-sm leading-relaxed text-paper/70">
                Diseñada para el flujo real de un revendedor: publicas, vendes,
                registras, analizas. Sin cambiar de pestaña.
              </p>
            </div>

            <div className="col-span-12 md:col-span-7">
              <div className="divide-y divide-paper/10">
                {[
                  { n: '01', t: 'Descripciones IA', d: 'Optimizadas para conversión. Tono, keywords y estructura por plataforma.' },
                  { n: '02', t: 'Limpieza EXIF', d: 'Metadatos eliminados. Publica duplicados en Vinted sin riesgo de shadowban.' },
                  { n: '03', t: 'Atajos iOS', d: 'Registra ingresos, gastos e impuestos en un toque. Categorías: producto, embalaje, plataforma, impuestos.' },
                  { n: '04', t: 'Dashboard financiero', d: 'Facturación, beneficio, ticket medio y qué producto vende más. Actualizado en tiempo real.' },
                ].map((f) => (
                  <div key={f.n} className="grid grid-cols-12 gap-4 py-8">
                    <span className="col-span-2 font-mono-nums text-sm font-semibold text-paper/40">{f.n}</span>
                    <div className="col-span-10">
                      <h3 className="font-serif text-2xl text-paper">{f.t}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-paper/70">{f.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CÓMO FUNCIONA (timeline editorial) ═══ */}
      <section id="como" className="border-b border-brand-900/10 bg-paper">
        <div className="mx-auto max-w-[1400px] px-8 py-24">
          <div className="mb-16 max-w-2xl">
            <span className="font-mono-nums text-xs font-semibold text-brand-900/50">N° 04</span>
            <h2 className="font-serif mt-3 text-4xl tracking-tight text-brand-900 md:text-6xl">
              De <span className="italic">reventa</span> a <span className="font-script text-[0.7em]">empresa</span>.
            </h2>
          </div>

          <div className="grid grid-cols-12 gap-8 border-t border-brand-900/10 pt-12">
            {[
              { n: '01', t: 'Publica', d: 'Subes la foto. Flipscale limpia los metadatos y genera una descripción optimizada en segundos.' },
              { n: '02', t: 'Vendes', d: 'El comprador paga. Tú envías. Todo registrado automáticamente en tu cuenta.' },
              { n: '03', t: 'Registras', d: 'Con el atajo de iOS apuntas el ingreso, el coste del producto, el embalaje y la comisión de la plataforma.' },
              { n: '04', t: 'Decides', d: 'El dashboard te dice qué producto y qué plataforma te dejan más margen. Escalas lo que funciona.' },
            ].map((s, i) => (
              <div key={s.n} className={`col-span-12 md:col-span-3 ${i > 0 ? 'md:border-l md:border-brand-900/10 md:pl-8' : ''}`}>
                <span className="font-mono-nums text-xs font-semibold text-brand-900/40">{s.n}</span>
                <h3 className="font-serif mt-4 text-3xl text-brand-900">{s.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-900/70">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PRECIOS (minimalista, sin tarjetas hinchadas) ═══ */}
      <section id="precios" className="border-b border-brand-900/10 bg-paper">
        <div className="mx-auto max-w-[1400px] px-8 py-24">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-6">
              <span className="font-mono-nums text-xs font-semibold text-brand-900/50">N° 05</span>
              <h2 className="font-serif mt-3 text-4xl tracking-tight text-brand-900 md:text-6xl">
                Un pago.<br />
                <span className="italic">Tuyo para siempre.</span>
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-brand-900/70">
                Sin suscripciones. Sin "plan pro" a los 3 meses. Compras la licencia,
                la app es tuya, y las actualizaciones vienen incluidas.
              </p>
            </div>

            <div className="col-span-12 md:col-span-6 md:pl-12">
              <div className="border-t border-brand-900/10 pt-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono-nums font-serif text-7xl text-brand-900">5€</span>
                  <span className="text-sm text-brand-900/60">pago único</span>
                </div>
                <ul className="mt-10 space-y-4 text-sm text-brand-900/80">
                  {[
                    'Descripciones IA ilimitadas',
                    'Limpieza de metadatos EXIF',
                    'Atajos de iOS para ingresos y gastos',
                    'Dashboard con gráficos y métricas',
                    'Actualizaciones incluidas de por vida',
                  ].map((x) => (
                    <li key={x} className="flex items-start gap-3">
                      <span className="mt-0.5 font-serif text-lg text-brand-900">✓</span>
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/register" className="mt-10 inline-flex rounded-full bg-brand-900 px-7 py-3.5 text-sm font-semibold text-paper transition hover:bg-brand-800">
                  Comprar licencia →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section id="faq" className="border-b border-brand-900/10 bg-paper">
        <div className="mx-auto max-w-[1400px] px-8 py-24">
          <span className="font-mono-nums text-xs font-semibold text-brand-900/50">N° 06</span>
          <h2 className="font-serif mt-3 text-4xl tracking-tight text-brand-900 md:text-5xl">
            Preguntas <span className="italic">frecuentes.</span>
          </h2>
          <div className="mt-12 grid gap-0 divide-y divide-brand-900/10 border-y border-brand-900/10">
            {[
              ['¿Funciona solo con Vinted?', 'No. Flipscale está diseñado para Vinted, pero el dashboard y los atajos de iOS funcionan con cualquier plataforma: Wallapop, Etsy, eBay, Depop.'],
              ['¿Qué pasa si Vinted cambia sus reglas?', 'La limpieza de EXIF y las descripciones IA se actualizan automáticamente. No tienes que hacer nada.'],
              ['¿Necesito suscripción mensual?', 'No. Pagas 5€ una vez y la licencia es tuya para siempre, con actualizaciones incluidas.'],
              ['¿Los atajos de iOS funcionan en Android?', 'Los atajos son exclusivos de iOS. El resto de la app funciona en cualquier navegador.'],
            ].map(([q, a]) => (
              <div key={q} className="grid grid-cols-12 gap-4 py-8">
                <h3 className="col-span-12 font-serif text-xl text-brand-900 md:col-span-5">{q}</h3>
                <p className="col-span-12 text-sm leading-relaxed text-brand-900/70 md:col-span-7">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA FINAL ═══ */}
      <section className="bg-obsidian text-paper">
        <div className="mx-auto max-w-[1400px] px-8 py-24">
          <div className="grid grid-cols-12 items-end gap-8">
            <div className="col-span-12 md:col-span-8">
              <h2 className="font-serif text-5xl leading-[0.95] tracking-tight md:text-7xl">
                Escala tu reventa<br />
                <span className="italic">con precisión.</span>
              </h2>
            </div>
            <div className="col-span-12 md:col-span-4 md:text-right">
              <Link href="/register" className="inline-flex rounded-full bg-paper px-7 py-3.5 text-sm font-semibold text-brand-900 transition hover:bg-white">
                Crear cuenta gratis →
              </Link>
              <p className="mt-4 text-xs text-paper/50">Sin tarjeta. Listo en 2 minutos.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER TIPO ESTUDIO ═══ */}
      <footer className="bg-obsidian text-paper">
        <div className="mx-auto max-w-[1400px] px-8 py-12">
          <div className="grid grid-cols-12 gap-8 border-t border-paper/10 pt-12">
            <div className="col-span-12 md:col-span-4">
              <Logo />
              <p className="mt-4 max-w-xs text-xs text-paper/50">
                Flipscale · Herramienta profesional para revendedores.
                Hecho con cuidado en España.
              </p>
            </div>
            <div className="col-span-6 md:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-paper/40">Producto</p>
              <ul className="mt-4 space-y-2 text-sm text-paper/70">
                <li><Link href="#producto">Funciones</Link></li>
                <li><Link href="#precios">Precios</Link></li>
                <li><Link href="#faq">FAQ</Link></li>
              </ul>
            </div>
            <div className="col-span-6 md:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-paper/40">Legal</p>
              <ul className="mt-4 space-y-2 text-sm text-paper/70">
                <li><Link href="#">Términos</Link></li>
                <li><Link href="#">Privacidad</Link></li>
                <li><Link href="#">Cookies</Link></li>
              </ul>
            </div>
            <div className="col-span-12 md:col-span-4 md:text-right">
              <p className="text-xs text-paper/40">© {new Date().getFullYear()} Flipscale</p>
              <p className="mt-1 font-script text-lg text-paper/60">— hecho para revendedores serios</p>
            </div>
          </div>
        </div>
      </footer>

    </main>
  );
}