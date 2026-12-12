// app/page.js  —  Landing Flipscale (rediseño: contraste + secciones alternas)
import Link from 'next/link';

// ── Nuevo isotipo: "F" con flecha ascendente (flip + scale) en azul marino ──
const Logo = ({ dark = false }) => (
  <span className="flex items-center gap-2.5">
    <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden>
      <rect x="2" y="2" width="28" height="28" rx="7" className={dark ? 'fill-white/10' : 'fill-brand-900'} />
      <path d="M11 22V10h9" stroke={dark ? '#F5F5F0' : '#fff'} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M11 16h6" stroke={dark ? '#F5F5F0' : '#fff'} strokeWidth="2.6" strokeLinecap="round"/>
      <path d="M20 14l3-3 3 3" stroke={dark ? '#60A5FA' : '#3A506B'} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span className={`text-[17px] font-bold tracking-tight ${dark ? 'text-paper' : 'text-brand-900'}`}>
      FLIPSCALE
    </span>
  </span>
);

export default function Landing() {
  return (
    <main className="min-h-screen bg-paper">

      {/* ══════════ NAVBAR (texto oscuro sobre hueso → visible) ══════════ */}
      <header className="sticky top-0 z-50 border-b border-gray-200/60 bg-paper/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Logo />
          <div className="hidden items-center gap-8 text-sm font-medium text-text-secondary md:flex">
            <Link href="#producto" className="transition-colors hover:text-brand-900">Producto</Link>
            <Link href="#como" className="transition-colors hover:text-brand-900">Cómo funciona</Link>
            <Link href="#testimonios" className="transition-colors hover:text-brand-900">Testimonios</Link>
            <Link href="#precios" className="transition-colors hover:text-brand-900">Precios</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-semibold text-brand-900 transition-opacity hover:opacity-70">Entrar</Link>
            <Link href="/register" className="btn-primary !px-5 !py-2.5 text-sm">Crear cuenta</Link>
          </div>
        </nav>
      </header>

      {/* ══════════ HERO (azul marino sobre hueso = contraste AAA) ══════════ */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-4xl px-6 pt-20 pb-12 text-center md:pt-28">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-800 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-profit"></span>
            Para revendedores de Vinted, Wallapop y Etsy
          </span>

          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-brand-900 md:text-7xl">
            Reventa con<br />
            <span className="text-brand-500">inteligencia.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-text-secondary md:text-xl">
            Flipscale convierte cada venta y cada gasto en decisiones. Beneficio real
            por plataforma, en tiempo real, sin hojas de cálculo.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/register" className="btn-primary w-full sm:w-auto">Empieza gratis</Link>
            <Link href="#como" className="btn-ghost w-full justify-center sm:w-auto">
              Ver cómo funciona →
            </Link>
          </div>

          <p className="mt-5 text-sm text-text-secondary">
            Sin tarjeta · Listo en 2 minutos · Licencia de por vida
          </p>
        </div>

        {/* Mockup del dashboard → muestra el producto (clave para vender) */}
        <div className="mx-auto max-w-5xl px-6 pb-20">
          <div className="rounded-2xl border border-gray-200 bg-white p-2 shadow-card">
            <div className="rounded-xl bg-paper p-6">
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {[
                  { l: 'Facturación', v: '4.820 €', c: 'text-brand-900' },
                  { l: 'Beneficio', v: '1.935 €', c: 'text-profit' },
                  { l: 'Ticket medio', v: '23,40 €', c: 'text-brand-900' },
                  { l: 'Margen', v: '40,1%', c: 'text-profit' },
                ].map((s) => (
                  <div key={s.l} className="rounded-lg border border-gray-200/70 bg-white p-4 text-left shadow-sm">
                    <p className="text-xs font-medium text-text-secondary">{s.l}</p>
                    <p className={`mt-1 font-mono-nums text-2xl font-bold ${s.c}`}>{s.v}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex h-40 items-end gap-2 rounded-lg border border-gray-200/70 bg-white p-4">
                {[35, 55, 42, 70, 60, 85, 75, 95].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t bg-brand-800" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ FEATURES (tarjetas blancas sobre hueso) ══════════ */}
      <section id="producto" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { t: 'Descripciones IA', d: 'Listings optimizados para maximizar la conversión en cada plataforma.' },
            { t: 'Limpieza de EXIF', d: 'Eliminamos los metadatos de la foto para publicar anuncios duplicados sin riesgo.' },
            { t: 'Atajos de iPhone', d: 'Registra ingresos y gastos por categoría en un toque desde el móvil.' },
            { t: 'Dashboard financiero', d: 'Facturación, beneficio, ticket medio y qué producto vende más.' },
          ].map((f) => (
            <div key={f.t} className="card">
              <h3 className="font-bold text-brand-900">{f.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ CÓMO FUNCIONA (sección OSCURA → texto hueso = visible) ══════════ */}
      <section id="como" className="bg-brand-900 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-paper md:text-4xl">
            De la reventa a la empresa
          </h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              { n: '01', t: 'Publica optimizado', d: 'Genera la descripción y limpia la foto. Sube el anuncio en segundos.' },
              { n: '02', t: 'Registra en un toque', d: 'El atajo de iOS apunta cada venta, gasto e impuesto automáticamente.' },
              { n: '03', t: 'Decide con datos', d: 'Tu dashboard te dice qué plataforma y qué producto te deja más margen.' },
            ].map((s) => (
              <div key={s.n}>
                <span className="font-mono-nums text-sm font-bold text-brand-500">{s.n}</span>
                <h3 className="mt-3 text-xl font-bold text-paper">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/70">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ PRECIOS (tarjeta destacada azul marino) ══════════ */}
      <section id="precios" className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-brand-900 md:text-4xl">
          Un pago. Tuyo para siempre.
        </h2>
        <p className="mt-3 text-text-secondary">Sin suscripciones. Sin sorpresas.</p>
        <div className="mt-10 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card">
          <div className="bg-brand-900 px-8 py-6 text-paper">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-500">Licencia de por vida</p>
            <p className="mt-2 font-mono-nums text-5xl font-extrabold">5 €</p>
          </div>
          <ul className="space-y-3 px-8 py-8 text-left text-sm text-text-primary">
            {['Descripciones IA ilimitadas', 'Limpieza de metadatos EXIF', 'Atajos de iOS para ingresos y gastos', 'Dashboard con gráficos y métricas', 'Actualizaciones incluidas'].map((x) => (
              <li key={x} className="flex items-center gap-3">
                <span className="text-profit">✓</span> {x}
              </li>
            ))}
          </ul>
          <div className="px-8 pb-8">
            <Link href="/register" className="btn-primary w-full">Empezar ahora</Link>
          </div>
        </div>
      </section>

      {/* ══════════ CTA FINAL (obsidiana) + FOOTER ══════════ */}
      <section className="bg-obsidian py-20 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-paper">Escala tu reventa con precisión.</h2>
        <Link href="/register" className="btn-primary mt-8 inline-flex">Crear cuenta gratis</Link>
      </section>

      <footer className="border-t border-gray-200 bg-paper py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-text-secondary md:flex-row">
          <Logo />
          <p>© {new Date().getFullYear()} Flipscale · Hecho para revendedores.</p>
        </div>
      </footer>

    </main>
  );
}