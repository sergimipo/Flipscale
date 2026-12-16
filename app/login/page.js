'use client';

import { useState } from 'react';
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

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [magicSent, setMagicSent] = useState(false);
  const [showPassword, setShowPassword] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setError('Credenciales incorrectas. Prueba de nuevo.');
      return;
    }
    router.push('/dashboard');
  };

  const handleMagicLink = async (e) => {
    e.preventDefault();
    if (!email) {
      setError('Escribe tu email para enviarte el enlace.');
      return;
    }
    setLoading(true);
    setError('');
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    setLoading(false);
    if (error) {
      setError('No se pudo enviar el enlace. Prueba de nuevo.');
      return;
    }
    setMagicSent(true);
  };

  const handleGoogle = async () => {
    setLoading(true);
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  };

  return (
    <main className="min-h-screen bg-paper text-brand-900">
      {/* NAV mínimo */}
      <header className="border-b border-brand-900/10">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
          <Link href="/" className="flex items-center gap-2.5 text-brand-900 transition hover:opacity-70">
            <Logo />
            <span className="text-[15px] font-bold tracking-tight">FLIPSCALE</span>
          </Link>
          <Link href="/register" className="text-sm font-medium text-text-secondary hover:text-brand-900 transition">
            ¿No tienes cuenta?
          </Link>
        </nav>
      </header>

      {/* LAYOUT EDITORIAL 2 COLUMNAS */}
      <div className="mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl grid-cols-1 items-center gap-12 px-8 py-16 lg:grid-cols-2 lg:gap-20">
        
        {/* Columna izquierda: mensaje editorial */}
        <div className="order-2 lg:order-1">
          <p className="font-mono-nums text-xs font-semibold tracking-widest text-brand-900/40">— EL ACCESO</p>
          <h1 className="mt-5 font-serif text-[44px] leading-[0.95] tracking-tight text-brand-900 md:text-[64px]">
            Bienvenido<br />
            <span className="italic text-brand-800">de nuevo.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-text-primary">
            Tu panel de control financiero, tal y como lo dejaste. Cada venta, cada gasto, cada margen.
          </p>
          <p className="mt-6 font-script text-2xl text-brand-900/60">sin fricción, sin contraseñas si no quieres.</p>
        </div>

        {/* Columna derecha: tarjeta de formulario */}
        <div className="order-1 lg:order-2">
          <div className="rounded-2xl border border-brand-900/10 bg-white p-8 shadow-card md:p-10">
            {magicSent ? (
              <div className="text-center">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-brand-900/5 text-2xl">
                  📬
                </div>
                <h2 className="font-serif text-3xl tracking-tight text-brand-900">Revisa tu correo</h2>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  Te hemos enviado un enlace mágico a{' '}
                  <span className="font-semibold text-brand-900">{email}</span>. Ábrelo para entrar.
                </p>
                <button
                  onClick={() => setMagicSent(false)}
                  className="mt-7 inline-flex rounded-md bg-brand-900 px-6 py-3 text-sm font-semibold text-paper transition hover:bg-brand-800"
                >
                  Volver
                </button>
              </div>
            ) : (
              <>
                <h2 className="font-serif text-3xl tracking-tight text-brand-900">Entra en tu cuenta</h2>
                <p className="mt-1.5 text-sm text-text-secondary">Accede a tu panel de Flipscale.</p>

                {/* GOOGLE */}
                <button
                  onClick={handleGoogle}
                  disabled={loading}
                  className="mt-7 flex w-full items-center justify-center gap-3 rounded-md border border-brand-900/15 bg-white px-4 py-3 text-sm font-semibold text-brand-900 transition hover:bg-paper disabled:opacity-60"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                  </svg>
                  Continuar con Google
                </button>

                {/* DIVIDER */}
                <div className="my-6 flex items-center gap-3">
                  <div className="h-px flex-1 bg-brand-900/10" />
                  <span className="text-xs text-brand-900/40">o</span>
                  <div className="h-px flex-1 bg-brand-900/10" />
                </div>

                {/* TOGGLE */}
                <div className="mb-5 flex rounded-md bg-paper p-1">
                  <button
                    onClick={() => setShowPassword(false)}
                    className={`flex-1 rounded-[4px] px-3 py-1.5 text-xs font-semibold transition ${
                      !showPassword ? 'bg-white text-brand-900 shadow-sm' : 'text-text-secondary'
                    }`}
                  >
                    Enlace mágico
                  </button>
                  <button
                    onClick={() => setShowPassword(true)}
                    className={`flex-1 rounded-[4px] px-3 py-1.5 text-xs font-semibold transition ${
                      showPassword ? 'bg-white text-brand-900 shadow-sm' : 'text-text-secondary'
                    }`}
                  >
                    Email y contraseña
                  </button>
                </div>

                {showPassword ? (
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-text-secondary">Email</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@email.com"
                        className="w-full rounded-md border border-brand-900/15 bg-white px-4 py-3 text-sm text-brand-900 outline-none transition placeholder:text-brand-900/30 focus:border-brand-900 focus:ring-2 focus:ring-brand-900/10"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-text-secondary">Contraseña</label>
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full rounded-md border border-brand-900/15 bg-white px-4 py-3 text-sm text-brand-900 outline-none transition placeholder:text-brand-900/30 focus:border-brand-900 focus:ring-2 focus:ring-brand-900/10"
                      />
                    </div>
                    {error && (
                      <p className="rounded-md border border-expense/30 bg-expense/5 p-3 text-xs text-expense">{error}</p>
                    )}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full rounded-md bg-brand-900 px-6 py-3 text-sm font-semibold text-paper transition hover:bg-brand-800 disabled:opacity-60"
                    >
                      {loading ? 'Entrando…' : 'Entrar'}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleMagicLink} className="space-y-4">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-text-secondary">Email</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@email.com"
                        className="w-full rounded-md border border-brand-900/15 bg-white px-4 py-3 text-sm text-brand-900 outline-none transition placeholder:text-brand-900/30 focus:border-brand-900 focus:ring-2 focus:ring-brand-900/10"
                      />
                      <p className="mt-1.5 text-xs text-brand-900/40">Te enviaremos un enlace para entrar sin contraseña.</p>
                    </div>
                    {error && (
                      <p className="rounded-md border border-expense/30 bg-expense/5 p-3 text-xs text-expense">{error}</p>
                    )}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full rounded-md bg-brand-900 px-6 py-3 text-sm font-semibold text-paper transition hover:bg-brand-800 disabled:opacity-60"
                    >
                      {loading ? 'Enviando…' : 'Enviar enlace mágico'}
                    </button>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}