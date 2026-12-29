'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

function Logo({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="410 410 420 420" fill="none" className={className} aria-label="Flipscale">
      <g transform="translate(0,1254) scale(0.1,-0.1)" fill="currentColor" stroke="none">
        <path d="M6890 8200 c-12 -7 -16 -40 -20 -157 l-5 -148 -530 -6 c-499 -5 -535 -7 -611 -27 -363 -95 -682 -326 -896 -649 -133 -199 -227 -424 -187 -448 5 -4 58 22 117 58 287 174 522 267 807 320 115 21 145 22 710 22 l590 0 3 -204 c4 -293 9 -296 238 -138 416 287 820 571 832 585 6 9 12 31 12 49 0 37 26 16 -400 325 -539 390 -594 428 -620 428 -14 0 -32 -5 -40 -10z" />
        <path d="M5645 6965 c-55 -36 -127 -83 -160 -104 -33 -22 -134 -87 -225 -147 -91 -59 -264 -172 -385 -252 -121 -79 -224 -152 -229 -162 -22 -48 -10 -58 471 -385 258 -175 505 -345 550 -377 83 -59 114 -69 149 -44 17 13 19 30 22 205 l4 190 486 3 c487 4 487 4 582 30 145 39 244 81 364 153 218 131 372 286 509 513 52 86 113 220 123 270 10 50 -15 50 -98 -1 -171 -104 -320 -165 -521 -217 -232 -59 -276 -61 -897 -58 l-555 3 -5 213 c-5 229 -6 232 -60 232 -14 0 -70 -29 -125 -65z" />
        <path d="M4575 6019 c-3 -19 -5 -304 -3 -634 l3 -600 24 -52 c13 -29 41 -69 63 -89 79 -71 63 -69 558 -69 431 0 446 1 490 21 60 28 126 98 145 153 12 34 15 94 15 261 l0 216 -127 82 c-71 45 -234 152 -363 238 -596 395 -756 498 -776 502 -19 3 -24 -1 -29 -29z" />
      </g>
    </svg>
  );
}

export default function PricingPage() {
  const [user, setUser] = useState(null);
  const [isPro, setIsPro] = useState(false);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    (async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          setUser(user);
          setEmail(user.email || '');
          const { data } = await supabase
            .from('subscriptions')
            .select('plan,status')
            .eq('user_id', user.id)
            .maybeSingle();
          if (data && data.status === 'active') setIsPro(true);
        }
      } catch (e) {
        console.error('Error cargando cuenta:', e);
      }
      setLoading(false);
    })();
  }, []);

  const handleCheckout = async () => {
    if (!user && !email) {
      setError('Escribe tu email para continuar.');
      return;
    }
    if (!user) {
      router.push(`/register?email=${encodeURIComponent(email)}&redirect=/pricing`);
      return;
    }
    setProcessing(true);
    setError('');
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ origin: window.location.origin, userId: user.id }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || 'Error al crear la sesión de pago');
        setProcessing(false);
      }
    } catch (err) {
      setError('Error de conexión');
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper">
        <div className="h-12 w-12 animate-pulse text-brand-900"><Logo /></div>
      </div>
    );
  }

  const features = [
    { title: 'Dashboard avanzado', desc: 'Gráficos por día, semana, mes y año con análisis por plataforma.' },
    { title: 'Borrado de metadatos', desc: 'Limpia tus fotos de GPS y datos ocultos sin subirlas a ningún servidor.' },
    { title: 'Descripciones IA', desc: 'Genera descripciones profesionales multilingües con un clic.' },
    { title: 'Registro rápido', desc: 'Añade ventas en 5 segundos desde el móvil sin salir de tu rutina.' },
    { title: 'Acceso de por vida', desc: 'Un solo pago. Sin suscripciones, sin renovaciones, sin sorpresas.' },
    { title: 'Funciones futuras', desc: 'Cada nueva herramienta que lancemos, la tendrás incluida.' },
  ];

  return (
    <main className="min-h-screen bg-paper text-brand-900">
      {/* HEADER */}
      <header className="sticky top-0 z-30 border-b border-brand-900/10 bg-paper/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-8">
          <Link href="/" className="flex items-center gap-2.5 text-brand-900 transition hover:opacity-70">
            <Logo />
            <span className="text-[15px] font-bold tracking-tight">FLIPSCALE</span>
          </Link>
          <div className="flex items-center gap-3">
            {user ? (
              <Link href="/dashboard" className="text-sm font-medium text-text-secondary transition hover:text-brand-900">
                Ir al dashboard
              </Link>
            ) : (
              <>
                <Link href="/login" className="text-sm font-medium text-text-secondary transition hover:text-brand-900">
                  Entrar
                </Link>
                <Link href="/register" className="rounded-md bg-brand-900 px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-brand-800">
                  Crear cuenta
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-8 py-16 md:py-24">
        {isPro ? (
          /* ---------- YA TIENES PRO ---------- */
          <div className="mx-auto max-w-lg rounded-lg border border-brand-900/10 bg-white p-10 text-center shadow-card">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-profit/10">
              <svg className="h-8 w-8 text-profit" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            <h1 className="font-serif text-3xl tracking-tight text-brand-900">Ya tienes Flipscale Pro</h1>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              Tu licencia de por vida está activa en la cuenta{' '}
              <span className="font-semibold text-brand-900">{user?.email}</span>. Disfruta de todas las herramientas sin límites.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/dashboard" className="rounded-md bg-brand-900 px-6 py-3 text-sm font-semibold text-paper transition hover:bg-brand-800">
                Ir al dashboard
              </Link>
              <Link href="/" className="rounded-md border border-brand-900/15 px-6 py-3 text-sm font-semibold text-brand-900 transition hover:bg-paper">
                Volver a la web
              </Link>
            </div>
          </div>
        ) : (
          /* ---------- TIENDA ---------- */
          <>
            <div className="text-center">
              <p className="mb-5 inline-flex items-center gap-2 rounded-md border border-brand-900/15 bg-brand-900/5 px-4 py-1.5 text-xs font-semibold text-brand-900">
                Oferta de lanzamiento
              </p>
              <h1 className="font-serif text-4xl tracking-tight text-brand-900 md:text-6xl">
                Un solo pago.
                <br />
                <span className="italic text-brand-800">Acceso para siempre.</span>
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-lg text-text-primary">
                Olvídate de cuotas mensuales. Paga una vez y accede a todas las herramientas de Flipscale de por vida.
              </p>
            </div>

            <div className="mt-14 grid gap-8 lg:grid-cols-5">
              {/* TARJETA DE PLAN */}
              <div className="relative overflow-hidden rounded-lg border border-brand-900/10 bg-white p-8 shadow-card lg:col-span-2">
                <div className="relative">
                  <div className="mb-1 inline-flex items-center gap-2 rounded-md bg-brand-900/5 px-3 py-1 text-xs font-bold text-brand-900">
                    FLIPSCALE PRO
                  </div>
                  <h2 className="font-serif text-2xl tracking-tight text-brand-900">Licencia de por vida</h2>
                  <p className="mt-1 text-sm text-text-secondary">Todo lo que un reseller necesita.</p>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="font-mono-nums font-serif text-6xl font-bold text-brand-900">5€</span>
                    <span className="text-sm text-text-secondary">· pago único</span>
                  </div>
                  <p className="mt-1 text-xs text-brand-900/40">Sin cuotas. Sin renovaciones.</p>

                  <div className="my-6 h-px bg-brand-900/10" />

                  {!user && (
                    <div className="mb-4">
                      <label className="mb-1.5 block text-xs font-medium text-text-secondary">Tu email</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@email.com"
                        className="w-full rounded-md border border-brand-900/15 bg-white px-3 py-2.5 text-sm text-brand-900 outline-none transition placeholder:text-brand-900/30 focus:border-brand-900 focus:ring-2 focus:ring-brand-900/10"
                      />
                      <p className="mt-1.5 text-xs text-brand-900/40">
                        Si no tienes cuenta, la crearemos automáticamente.
                      </p>
                    </div>
                  )}

                  {error && (
                    <div className="mb-4 rounded-md border border-expense/30 bg-expense/5 p-3 text-xs text-expense">
                      {error}
                    </div>
                  )}

                  <button
                    onClick={handleCheckout}
                    disabled={processing}
                    className="w-full rounded-md bg-brand-900 px-6 py-3 text-sm font-semibold text-paper transition hover:bg-brand-800 disabled:opacity-60"
                  >
                    {processing ? 'Redirigiendo a Stripe…' : !user ? 'Crear cuenta y comprar' : 'Comprar por 5 €'}
                  </button>

                  <div className="mt-4 flex items-center justify-center gap-2 text-xs text-brand-900/40">
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Pago seguro con Stripe
                  </div>
                </div>
              </div>

              {/* FEATURES */}
              <div className="lg:col-span-3">
                <p className="mb-5 text-[11px] font-bold uppercase tracking-widest text-brand-900/40">Todo incluido</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {features.map((f) => (
                    <div key={f.title} className="rounded-lg border border-brand-900/10 bg-white p-5 transition hover:border-brand-900/25">
                      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-md bg-brand-900/5 text-brand-900">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="font-serif text-base font-bold text-brand-900">{f.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-text-secondary">{f.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div className="mt-20">
              <h2 className="text-center font-serif text-2xl tracking-tight text-brand-900 md:text-3xl">Preguntas frecuentes</h2>
              <div className="mx-auto mt-8 max-w-3xl space-y-3">
                {[
                  { q: '¿Tengo que pagar cada mes?', a: 'No. Pagas 5€ una sola vez y accedes para siempre a todas las funciones actuales y futuras.' },
                  { q: '¿Qué pasa si ya tengo cuenta gratuita?', a: 'Tu cuenta se actualizará automáticamente a Pro tras el pago. No pierdes nada de lo que ya hayas guardado.' },
                  { q: '¿Qué métodos de pago aceptáis?', a: 'Tarjeta de crédito/débito a través de Stripe. Pago 100% seguro.' },
                  { q: '¿Puedo pedir un reembolso?', a: 'Sí, tienes 14 días para pedir un reembolso completo sin preguntas.' },
                ].map((item) => (
                  <details key={item.q} className="group rounded-lg border border-brand-900/10 bg-white p-5 transition open:border-brand-900/25">
                    <summary className="flex cursor-pointer items-center justify-between text-sm font-semibold text-brand-900">
                      {item.q}
                      <svg className="h-4 w-4 text-brand-900/40 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* FOOTER */}
      <footer className="border-t border-brand-900/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-8 py-8 text-xs md:flex-row">
          <div className="flex items-center gap-2 text-brand-900">
            <Logo className="h-6 w-6" />
            <span className="text-brand-900/40">© 2026 Flipscale</span>
          </div>
          <div className="flex gap-4 text-text-secondary">
            <Link href="/" className="transition hover:text-brand-900">Inicio</Link>
            <Link href="/login" className="transition hover:text-brand-900">Entrar</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}