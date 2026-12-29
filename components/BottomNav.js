'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function BottomNav() {
  const pathname = usePathname();

  const show =
    pathname === '/dashboard' || pathname === '/tools' || pathname === '/tools/description';
  if (!show) return null;

  const activeKey =
    pathname === '/tools/description' ? 'ia' : pathname === '/tools' ? 'tools' : 'dashboard';

  return (
    <nav
      className="fixed inset-x-3 bottom-4 z-40 rounded-xl border border-brand-900/10 bg-white/95 backdrop-blur-md shadow-2xl shadow-brand-900/10 lg:hidden"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto grid h-[68px] w-full grid-cols-3 items-stretch px-2">
        {/* RESUMEN */}
        <Link
          href="/dashboard"
          className={`flex flex-col items-center justify-center gap-1.5 py-2 transition ${
            activeKey === 'dashboard' ? 'text-brand-900' : 'text-brand-900/40'
          }`}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 17l6-6 4 4 8-8" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 7h7v7" />
          </svg>
          <span className={`text-[10px] leading-none ${activeKey === 'dashboard' ? 'font-bold' : 'font-medium'}`}>
            Resumen
          </span>
        </Link>

        {/* METADATOS */}
        <Link
          href="/tools"
          className={`flex flex-col items-center justify-center gap-1.5 py-2 transition ${
            activeKey === 'tools' ? 'text-brand-900' : 'text-brand-900/40'
          }`}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
          <span className={`text-[10px] leading-none ${activeKey === 'tools' ? 'font-bold' : 'font-medium'}`}>
            Metadatos
          </span>
        </Link>

        {/* IA */}
        <Link
          href="/tools/description"
          className={`flex flex-col items-center justify-center gap-1.5 py-2 transition ${
            activeKey === 'ia' ? 'text-brand-900' : 'text-brand-900/40'
          }`}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
            />
          </svg>
          <span className={`text-[10px] leading-none ${activeKey === 'ia' ? 'font-bold' : 'font-medium'}`}>
            IA
          </span>
        </Link>
      </div>
    </nav>
  );
}