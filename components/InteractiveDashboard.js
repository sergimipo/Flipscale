'use client';

import { useState, useEffect } from 'react';

const IconMoney = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="6" width="20" height="12" rx="2" />
    <circle cx="12" cy="12" r="3" />
    <path d="M6 12h.01" /><path d="M18 12h.01" />
  </svg>
);
const IconBox = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);
const IconSwap = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="17 1 21 5 17 9" /><path d="M3 11V9a4 4 0 0 1 4-4h14" />
    <polyline points="7 23 3 19 7 15" /><path d="M21 13v2a4 4 0 0 1-4 4H3" />
  </svg>
);
const IconChart = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

const METRICS = [
  { key: 'revenue', label: 'Facturación', value: 4820, suffix: ' €', change: '+22.3%', color: '#0A192F', Icon: IconMoney },
  { key: 'orders', label: 'Ventas', value: 206, suffix: '', change: '+13.8%', color: '#3A506B', Icon: IconBox },
  { key: 'profit', label: 'Beneficio', value: 1935, suffix: ' €', change: '+28.0%', color: '#10B981', Icon: IconSwap },
  { key: 'margin', label: 'Margen', value: 40.1, suffix: '%', change: '+1.7pp', color: '#0A192F', Icon: IconChart },
];

export default function InteractiveDashboard() {
  const [activeMetric, setActiveMetric] = useState('revenue');
  const [animatedValue, setAnimatedValue] = useState(0);

  const current = METRICS.find((m) => m.key === activeMetric);

  useEffect(() => {
    const target = current.value;
    const duration = 800;
    const start = performance.now();
    const animate = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedValue(target * eased);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [activeMetric, current.value]);

  const isActive = (key) => activeMetric === key;

  return (
    <div className="w-full">
      
      {/* ═══ DESKTOP: Contenedor con altura fija y padding controlado ═══ */}
      <div className="hidden lg:block relative w-full" style={{ minHeight: '520px' }}>
        
        {/* Iconos en las 4 esquinas con coordenadas fijas */}
        <button
          type="button"
          onMouseEnter={() => setActiveMetric('revenue')}
          onClick={() => setActiveMetric('revenue')}
          className={`absolute top-4 left-4 h-14 w-14 flex items-center justify-center rounded-2xl border bg-white text-brand-900 shadow-lg transition-all hover:scale-110 animate-float-slow z-20 ${
            isActive('revenue') ? 'border-brand-900 ring-2 ring-brand-900/15' : 'border-brand-900/10'
          }`}
          aria-label="Facturación"
        >
          <IconMoney />
        </button>

        <button
          type="button"
          onMouseEnter={() => setActiveMetric('orders')}
          onClick={() => setActiveMetric('orders')}
          className={`absolute top-4 right-4 h-14 w-14 flex items-center justify-center rounded-2xl border bg-white text-brand-900 shadow-lg transition-all hover:scale-110 animate-float-medium z-20 ${
            isActive('orders') ? 'border-brand-900 ring-2 ring-brand-900/15' : 'border-brand-900/10'
          }`}
          aria-label="Ventas"
        >
          <IconBox />
        </button>

        <button
          type="button"
          onMouseEnter={() => setActiveMetric('profit')}
          onClick={() => setActiveMetric('profit')}
          className={`absolute bottom-4 left-4 h-14 w-14 flex items-center justify-center rounded-2xl border bg-white text-brand-900 shadow-lg transition-all hover:scale-110 animate-float-fast z-20 ${
            isActive('profit') ? 'border-brand-900 ring-2 ring-brand-900/15' : 'border-brand-900/10'
          }`}
          aria-label="Beneficio"
        >
          <IconSwap />
        </button>

        <button
          type="button"
          onMouseEnter={() => setActiveMetric('margin')}
          onClick={() => setActiveMetric('margin')}
          className={`absolute bottom-4 right-4 h-14 w-14 flex items-center justify-center rounded-2xl border bg-white text-brand-900 shadow-lg transition-all hover:scale-110 animate-float-slow z-20 ${
            isActive('margin') ? 'border-brand-900 ring-2 ring-brand-900/15' : 'border-brand-900/10'
          }`}
          aria-label="Margen"
        >
          <IconChart />
        </button>

        {/* Tarjeta centrada absolutamente */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-10">
          <div className="rounded-2xl border border-brand-900/10 bg-white p-8 shadow-2xl shadow-brand-900/10">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-brand-900/20"></span>
                <span className="h-2.5 w-2.5 rounded-full bg-brand-900/20"></span>
                <span className="h-2.5 w-2.5 rounded-full bg-brand-900/20"></span>
              </div>
              <span className="font-mono text-[10px] text-brand-900/40">flipscale.app</span>
            </div>

            <div className="mb-6">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-text-secondary">
                {current.label}
              </p>
              <p className="font-mono-nums font-serif text-5xl font-bold" style={{ color: current.color }}>
                {Math.round(animatedValue).toLocaleString('es-ES')}{current.suffix}
              </p>
              <p className="mt-2 text-sm font-medium" style={{ color: current.color }}>
                ▲ {current.change} vs mes anterior
              </p>
            </div>

            <div className="h-24 w-full">
              <svg viewBox="0 0 300 80" className="h-full w-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="miniChartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={current.color} stopOpacity="0.2" />
                    <stop offset="100%" stopColor={current.color} stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,60 Q50,50 100,40 T200,25 T300,10 L300,80 L0,80 Z" fill="url(#miniChartGrad)" />
                <path d="M0,60 Q50,50 100,40 T200,25 T300,10" fill="none" stroke={current.color} strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>

            <div className="mt-6 flex gap-2">
              {METRICS.map(({ key }) => (
                <button
                  key={key}
                  onClick={() => setActiveMetric(key)}
                  className={`h-1 flex-1 rounded-full transition-all ${isActive(key) ? 'bg-brand-900' : 'bg-brand-900/10'}`}
                  aria-label={key}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ═══ MÓVIL/TABLET ═══ */}
      <div className="lg:hidden">
        <div className="rounded-2xl border border-brand-900/10 bg-white p-8 shadow-2xl shadow-brand-900/10">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-brand-900/20"></span>
              <span className="h-2.5 w-2.5 rounded-full bg-brand-900/20"></span>
              <span className="h-2.5 w-2.5 rounded-full bg-brand-900/20"></span>
            </div>
            <span className="font-mono text-[10px] text-brand-900/40">flipscale.app</span>
          </div>

          <div className="mb-6">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-text-secondary">
              {current.label}
            </p>
            <p className="font-mono-nums font-serif text-5xl font-bold" style={{ color: current.color }}>
              {Math.round(animatedValue).toLocaleString('es-ES')}{current.suffix}
            </p>
            <p className="mt-2 text-sm font-medium" style={{ color: current.color }}>
              ▲ {current.change} vs mes anterior
            </p>
          </div>

          <div className="h-24 w-full">
            <svg viewBox="0 0 300 80" className="h-full w-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="miniChartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={current.color} stopOpacity="0.2" />
                  <stop offset="100%" stopColor={current.color} stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0,60 Q50,50 100,40 T200,25 T300,10 L300,80 L0,80 Z" fill="url(#miniChartGrad)" />
              <path d="M0,60 Q50,50 100,40 T200,25 T300,10" fill="none" stroke={current.color} strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>

          <div className="mt-6 flex gap-2">
            {METRICS.map(({ key }) => (
              <button
                key={key}
                onClick={() => setActiveMetric(key)}
                className={`h-1 flex-1 rounded-full transition-all ${isActive(key) ? 'bg-brand-900' : 'bg-brand-900/10'}`}
                aria-label={key}
              />
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-4 gap-3">
          {METRICS.map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => setActiveMetric(key)}
              className={`flex flex-col items-center gap-2 rounded-xl border bg-white p-3 text-brand-900 transition-all ${
                isActive(key) ? 'border-brand-900 shadow-md' : 'border-brand-900/10'
              }`}
            >
              <Icon />
              <span className="text-[10px] font-medium text-text-secondary">{label}</span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}