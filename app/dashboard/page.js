'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';

/* ═══════════════ PALETA ═══════════════ */
const CHART = {
  revenue: '#0A192F',
  orders:  '#3A506B',
  profit:  '#10B981',
  expense: '#EF4444',
  neutral: '#4B5563',
  axis:    '#4B5563',
  grid:    '#0A192F',
};
const PLATFORM = {
  vinted:   { color: '#0A192F', letter: 'V', label: 'Vinted' },
  wallapop: { color: '#3A506B', letter: 'W', label: 'Wallapop' },
  etsy:     { color: '#10B981', letter: 'E', label: 'Etsy' },
  otra:     { color: '#4B5563', letter: 'O', label: 'Otra' },
  producto: { color: '#0A192F', letter: 'P', label: 'Producto' },
  impuestos:{ color: '#3A506B', letter: 'I', label: 'Impuestos' },
  embalaje: { color: '#EF4444', letter: 'B', label: 'Embalaje' },
};

/* ═══════════════ HELPERS ═══════════════ */
const money = (n) => Number(n || 0).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
const moneyShort = (n) => (Math.abs(n) >= 1000 ? (n / 1000).toFixed(1) + 'k €' : n.toFixed(0) + ' €');
const pct = (n) => Number(n || 0).toFixed(1) + '%';
const dateShort = (s) => new Date(s).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' });

/* ═══════════════ LOGO ═══════════════ */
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

/* ═══════════════ TOOLTIP ═══════════════ */
function ChartTooltip({ active, payload, label, suffix = '€' }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-brand-900/10 bg-white px-4 py-3 shadow-2xl shadow-brand-900/10">
      {label && <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-text-secondary">{label}</p>}
      <div className="space-y-1.5">
        {payload.map((entry) => {
          const color = entry.color || entry.stroke || entry.fill || '#0A192F';
          const val = Number(entry.value || 0);
          return (
            <div key={entry.dataKey || entry.name} className="flex items-center justify-between gap-8">
              <span className="flex items-center gap-2 text-xs text-text-primary">
                <span className="h-2 w-2 rounded-full" style={{ background: color }} />
                {entry.name}
              </span>
              <span className="font-mono-nums text-sm font-bold" style={{ color }}>
                {val.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {suffix}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ═══════════════ SPARKLINE ═══════════════ */
function MiniSparkline({ data = [], color = '#0A192F', id, height = 48 }) {
  if (data.length < 2) return <div style={{ height }} />;
  const w = 300, h = 80;
  const vals = data.map((d) => d[id] ?? 0);
  const min = Math.min(...vals), max = Math.max(...vals), range = max - min || 1;
  const step = w / (vals.length - 1);
  const pts = vals.map((v, i) => [i * step, h - ((v - min) / range) * (h - 10) - 5]);
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const area = `${line} L${w},${h} L0,${h} Z`;
  const gid = `fs-sp-${id}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height }} preserveAspectRatio="none">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gid})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ═══════════════ ICONOS ═══════════════ */
function PlatformIcon({ name, size = 20 }) {
  const p = PLATFORM[name] || PLATFORM.otra;
  return (
    <span className="flex shrink-0 items-center justify-center rounded-full font-bold text-white"
      style={{ width: size, height: size, backgroundColor: p.color, fontSize: size * 0.5 }}>
      {p.letter}
    </span>
  );
}
function ArrowIcon({ up, className = 'h-3 w-3' }) {
  return up ? (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor"><path d="M10 3l6 6h-4v8H8V9H4l6-6z" /></svg>
  ) : (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor"><path d="M10 17l-6-6h4V3h4v8h4l-6 6z" /></svg>
  );
}

/* ═══════════════ KPI CARD (clicable) ═══════════════ */
function StatCard({ title, value, color, data, dataKey, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group rounded-lg border border-brand-900/10 bg-white p-6 text-left transition-all hover:border-brand-900/25 hover:shadow-card"
    >
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold uppercase tracking-widest text-text-secondary">{title}</p>
        <svg className="h-4 w-4 text-brand-900/20 transition group-hover:text-brand-900/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5-5 5M6 7l5 5-5 5" />
        </svg>
      </div>
      <p className="font-mono-nums mt-2 font-serif text-4xl font-bold md:text-5xl" style={{ color }}>{value}</p>
      {data && data.length > 1 && (
        <div className="mt-4"><MiniSparkline data={data} color={color} id={dataKey} /></div>
      )}
    </button>
  );
}

/* ═══════════════ MODAL DE DETALLE ═══════════════ */
const KPI_CONFIG = {
  beneficio:   { title: 'Beneficio',     color: CHART.profit,  dataKey: 'beneficio', suffix: '€', formula: 'Ingresos − Gastos del período.' },
  ingresos:    { title: 'Ingresos',      color: CHART.revenue, dataKey: 'ingresos',  suffix: '€', formula: 'Suma de todas las ventas registradas.' },
  gastos:      { title: 'Gastos',        color: CHART.expense, dataKey: 'gastos',    suffix: '€', formula: 'Suma de todos los costos registrados.' },
  margen:      { title: 'Margen',        color: CHART.orders,  dataKey: 'margen',    suffix: '%', formula: 'Beneficio ÷ Ingresos × 100.' },
  ticket:      { title: 'Ticket medio',  color: CHART.orders,  dataKey: 'ticket',    suffix: '€', formula: 'Ingresos ÷ número de ventas.' },
  movimientos: { title: 'Movimientos',   color: CHART.orders,  dataKey: 'count',     suffix: '',  formula: 'Total de transacciones registradas.' },
};

function KpiModal({ kpi, onClose, series, breakdown, transactions }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);

  if (!kpi) return null;
  const cfg = KPI_CONFIG[kpi];
  const total = kpi === 'movimientos'
    ? transactions.length
    : kpi === 'margen'
      ? (breakdown.reduce((s, p) => s + p.ingresos, 0) > 0 ? (breakdown.reduce((s, p) => s + (p.ingresos - p.gastos), 0) / breakdown.reduce((s, p) => s + p.ingresos, 0)) * 100 : 0)
      : kpi === 'ticket'
        ? (breakdown.reduce((s, p) => s + p.ventas, 0) > 0 ? breakdown.reduce((s, p) => s + p.ingresos, 0) / breakdown.reduce((s, p) => s + p.ventas, 0) : 0)
        : kpi === 'ingresos' ? breakdown.reduce((s, p) => s + p.ingresos, 0)
        : kpi === 'gastos' ? breakdown.reduce((s, p) => s + p.gastos, 0)
        : breakdown.reduce((s, p) => s + (p.ingresos - p.gastos), 0);

  const rows = breakdown.map((p) => {
    let value;
    if (kpi === 'ingresos') value = p.ingresos;
    else if (kpi === 'gastos') value = p.gastos;
    else if (kpi === 'beneficio') value = p.ingresos - p.gastos;
    else if (kpi === 'margen') value = p.ingresos > 0 ? ((p.ingresos - p.gastos) / p.ingresos) * 100 : 0;
    else if (kpi === 'ticket') value = p.ventas > 0 ? p.ingresos / p.ventas : 0;
    else value = p.ventas + p.compras;
    return { ...p, value };
  }).sort((a, b) => Math.abs(b.value) - Math.abs(a.value));
  const maxAbs = Math.max(...rows.map((r) => Math.abs(r.value)), 1);

  const relevantTx = kpi === 'ingresos' || kpi === 'ticket'
    ? transactions.filter((t) => t.type === 'ingreso')
    : kpi === 'gastos'
      ? transactions.filter((t) => t.type === 'gasto')
      : transactions;

  const fmtVal = (v) => cfg.suffix === '%' ? pct(v) : cfg.suffix === '' ? String(Math.round(v)) : money(v);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-brand-900/40 p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-brand-900/10 bg-paper shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-brand-900/10 bg-white px-8 py-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-text-secondary">{cfg.title}</p>
            <p className="font-mono-nums mt-1 font-serif text-5xl font-bold md:text-6xl" style={{ color: cfg.color }}>{fmtVal(total)}</p>
            <p className="mt-2 text-xs text-brand-900/50">{cfg.formula}</p>
          </div>
          <button onClick={onClose} className="rounded-md p-2 text-brand-900/50 transition hover:bg-paper hover:text-brand-900" aria-label="Cerrar">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="grid flex-1 grid-cols-1 gap-6 overflow-y-auto p-8 lg:grid-cols-2">
          {/* Gráfico */}
          <div className="rounded-lg border border-brand-900/10 bg-white p-5">
            <p className="mb-4 text-[11px] font-bold uppercase tracking-widest text-text-secondary">Evolución</p>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={series} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id={`modal-${kpi}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={cfg.color} stopOpacity="0.2" />
                      <stop offset="100%" stopColor={cfg.color} stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke={CHART.grid} strokeOpacity="0.06" vertical={false} />
                  <XAxis dataKey="date" tick={{ fill: CHART.axis, fontSize: 10 }} axisLine={false} tickLine={false} minTickGap={28} />
                  <YAxis tick={{ fill: CHART.axis, fontSize: 10 }} axisLine={false} tickLine={false} width={48}
                    tickFormatter={(v) => cfg.suffix === '%' ? v.toFixed(0) + '%' : cfg.suffix === '' ? v : moneyShort(v)} />
                  <Tooltip content={<ChartTooltip suffix={cfg.suffix} />} cursor={{ stroke: CHART.grid, strokeOpacity: 0.2 }} />
                  <Area type="monotone" dataKey={cfg.dataKey} name={cfg.title} stroke={cfg.color} strokeWidth="2"
                    fill={`url(#modal-${kpi})`} dot={false} activeDot={{ r: 4, strokeWidth: 2, stroke: '#fff' }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Desglose por plataforma */}
          <div className="rounded-lg border border-brand-900/10 bg-white p-5">
            <p className="mb-4 text-[11px] font-bold uppercase tracking-widest text-text-secondary">Por plataforma</p>
            {rows.length === 0 ? (
              <p className="py-8 text-center text-sm text-brand-900/40">Sin datos en este período</p>
            ) : (
              <div className="space-y-4">
                {rows.map((r) => (
                  <div key={r.name}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 capitalize text-brand-900">
                        <PlatformIcon name={r.name} size={18} /> {r.name}
                      </span>
                      <span className="font-mono-nums font-bold" style={{ color: cfg.color }}>{fmtVal(r.value)}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-paper">
                      <div className="h-full rounded-full transition-all" style={{ width: `${(Math.abs(r.value) / maxAbs) * 100}%`, backgroundColor: cfg.color }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Transacciones */}
        <div className="border-t border-brand-900/10 bg-white">
          <p className="px-8 pt-5 text-[11px] font-bold uppercase tracking-widest text-text-secondary">Transacciones que lo componen</p>
          <div className="max-h-48 overflow-y-auto px-8 py-4">
            {relevantTx.length === 0 ? (
              <p className="py-4 text-center text-sm text-brand-900/40">Sin transacciones</p>
            ) : (
              <ul className="divide-y divide-brand-900/5">
                {relevantTx.slice(0, 15).map((t) => (
                  <li key={t.id} className="flex items-center justify-between py-2.5 text-sm">
                    <span className="flex items-center gap-3">
                      <span className={`flex h-6 w-6 items-center justify-center rounded ${t.type === 'ingreso' ? 'bg-profit/10 text-profit' : 'bg-expense/10 text-expense'}`}>
                        <ArrowIcon up={t.type === 'ingreso'} className="h-3 w-3" />
                      </span>
                      <span className="capitalize text-brand-900">{t.category}</span>
                      {t.note && <span className="text-text-secondary">· {t.note}</span>}
                    </span>
                    <span className="flex items-center gap-4">
                      <span className="text-xs text-brand-900/40">{dateShort(t.created_at)}</span>
                      <span className={`font-mono-nums font-bold ${t.type === 'ingreso' ? 'text-profit' : 'text-expense'}`}>
                        {t.type === 'ingreso' ? '+' : '−'}{money(Number(t.amount))}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════ PÁGINA ═══════════════ */
export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [isPro, setIsPro] = useState(false);
  const [justUpgraded, setJustUpgraded] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState('month');
  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState('ingreso');
  const [formCategory, setFormCategory] = useState('vinted');
  const [formAmount, setFormAmount] = useState('');
  const [formNote, setFormNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedKpi, setSelectedKpi] = useState(null);

  const router = useRouter();
  const supabase = createClient();

  const CATEGORIES = {
    ingreso: ['vinted', 'wallapop', 'etsy', 'otra'],
    gasto: ['producto', 'impuestos', 'embalaje'],
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('add') === '1') setShowForm(true);
    const open = () => setShowForm(true);
    window.addEventListener('flipscale-open-add', open);
    return () => window.removeEventListener('flipscale-open-add', open);
  }, []);

  const loadTransactions = async () => {
    const { data } = await supabase.from('transactions').select('*').order('created_at', { ascending: false });
    setTransactions(data || []);
  };

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/login'); return; }
      setUser(user);
      setLoading(false);
    };
    getUser();
    loadTransactions();
    const channel = supabase
      .channel('cambios-transacciones')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'transactions' }, () => loadTransactions())
      .subscribe();
    return () => supabase.removeChannel(channel);
  }, []);

  useEffect(() => {
    if (!user) return;
    supabase.from('subscriptions').select('plan,status').eq('user_id', user.id).maybeSingle()
      .then(({ data }) => { if (data && data.status === 'active') setIsPro(true); }).catch(() => {});
  }, [user]);

  useEffect(() => {
    if (!user) return;
    const params = new URLSearchParams(window.location.search);
    const success = params.get('success');
    const sessionId = params.get('session_id');
    if (success === 'true' && sessionId) {
      fetch('/api/confirm-subscription', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sessionId }),
      }).then((res) => { if (res.ok) { setIsPro(true); setJustUpgraded(true); } })
        .catch((err) => console.error('Error confirmando pago:', err))
        .finally(() => { window.history.replaceState({}, document.title, '/dashboard'); });
    }
  }, [user]);

  const handleSignOut = async () => { await supabase.auth.signOut(); router.push('/login'); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const amount = Number(String(formAmount).replace(',', '.'));
    if (!Number.isFinite(amount) || amount <= 0) return;
    setSaving(true);
    await supabase.from('transactions').insert({ user_id: user.id, type: formType, category: formCategory, amount, note: formNote.trim() || null });
    setSaving(false);
    setFormAmount(''); setFormNote(''); setShowForm(false);
    loadTransactions();
  };

  const filteredTransactions = useMemo(() => {
    const now = new Date();
    const cutoff = new Date();
    if (period === 'day') cutoff.setDate(now.getDate() - 1);
    else if (period === 'week') cutoff.setDate(now.getDate() - 7);
    else if (period === 'month') cutoff.setDate(now.getDate() - 30);
    else cutoff.setFullYear(now.getFullYear() - 1);
    return transactions.filter((t) => new Date(t.created_at) >= cutoff);
  }, [transactions, period]);

  const chartData = useMemo(() => {
    const pad = (n) => String(n).padStart(2, '0');
    const dayKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const now = new Date();
    const buckets = [];
    if (period === 'day') {
      for (let i = 23; i >= 0; i--) { const d = new Date(now.getTime() - i * 3600 * 1000); buckets.push({ key: `${pad(d.getHours())}:00`, label: `${pad(d.getHours())}:00` }); }
    } else if (period === 'week') {
      for (let i = 6; i >= 0; i--) { const d = new Date(now); d.setDate(now.getDate() - i); buckets.push({ key: dayKey(d), label: d.toLocaleDateString('es-ES', { weekday: 'short' }) }); }
    } else if (period === 'month') {
      for (let i = 29; i >= 0; i--) { const d = new Date(now); d.setDate(now.getDate() - i); buckets.push({ key: dayKey(d), label: d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }) }); }
    } else {
      for (let i = 11; i >= 0; i--) { const d = new Date(now.getFullYear(), now.getMonth() - i, 1); buckets.push({ key: `${d.getFullYear()}-${pad(d.getMonth() + 1)}`, label: d.toLocaleDateString('es-ES', { month: 'short' }) }); }
    }
    const nets = {}, agg = {};
    buckets.forEach((b) => { nets[b.key] = {}; agg[b.key] = { ing: 0, gas: 0, count: 0 }; });
    const platforms = new Set();
    const keyFor = (d) => period === 'day' ? `${pad(d.getHours())}:00` : period === 'year' ? `${d.getFullYear()}-${pad(d.getMonth() + 1)}` : dayKey(d);
    filteredTransactions.forEach((t) => {
      const key = keyFor(new Date(t.created_at));
      if (!nets[key]) return;
      const cat = String(t.category).toLowerCase();
      const amt = Number(t.amount);
      platforms.add(cat);
      nets[key][cat] = (nets[key][cat] || 0) + (t.type === 'ingreso' ? amt : -amt);
      if (t.type === 'ingreso') agg[key].ing += amt; else agg[key].gas += amt;
      agg[key].count += 1;
    });
    const platformList = Array.from(platforms);
    let accNet = 0, accIng = 0, accCount = 0;
    const series = buckets.map((b) => {
      const ing = agg[b.key].ing, gas = agg[b.key].gas, count = agg[b.key].count;
      accNet += ing - gas; accIng += ing; accCount += count;
      return { date: b.label, ingresos: ing, gastos: gas, count, beneficio: accNet, ticket: accCount > 0 ? accIng / accCount : 0, margen: accIng > 0 ? (accNet / accIng) * 100 : 0 };
    });
    const flow = buckets.map((b) => { const row = { date: b.label }; platformList.forEach((p) => { row[p] = nets[b.key][p] || 0; }); return row; });
    return { flow, series, platforms: platformList };
  }, [filteredTransactions, period]);

  const platformBreakdown = useMemo(() => {
    const map = {};
    filteredTransactions.forEach((t) => {
      const cat = String(t.category).toLowerCase();
      if (!map[cat]) map[cat] = { ingresos: 0, gastos: 0, ventas: 0, compras: 0 };
      if (t.type === 'ingreso') { map[cat].ingresos += Number(t.amount); map[cat].ventas++; }
      else { map[cat].gastos += Number(t.amount); map[cat].compras++; }
    });
    return Object.entries(map)
      .map(([name, d]) => ({ name, ...d, beneficio: d.ingresos - d.gastos, color: (PLATFORM[name] || PLATFORM.otra).color }))
      .sort((a, b) => b.beneficio - a.beneficio);
  }, [filteredTransactions]);

  const kpis = useMemo(() => {
    const sum = (list) => list.reduce((s, t) => s + Number(t.amount), 0);
    const ing = filteredTransactions.filter((t) => t.type === 'ingreso');
    const gas = filteredTransactions.filter((t) => t.type === 'gasto');
    const ingresos = sum(ing), gastos = sum(gas), beneficio = ingresos - gastos;
    return { ingresos, gastos, beneficio, margen: ingresos > 0 ? (beneficio / ingresos) * 100 : 0, ticketMedio: ing.length > 0 ? ingresos / ing.length : 0, transacciones: filteredTransactions.length };
  }, [filteredTransactions]);

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center bg-paper"><div className="h-12 w-12 animate-pulse text-brand-900"><Logo /></div></div>;
  }

  const periodLabel = period === 'day' ? '24h' : period === 'week' ? '7 días' : period === 'month' ? '30 días' : '12 meses';

  return (
    <div className="min-h-screen bg-paper text-brand-900">
      {sidebarOpen && <div className="fixed inset-0 z-40 bg-brand-900/50 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />}

      {/* SIDEBAR */}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-60 flex-col border-r border-brand-900/10 bg-white transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-16 items-center justify-between border-b border-brand-900/10 px-6">
          <div className="flex items-center gap-3 text-brand-900">
            <Logo className="h-7 w-7" />
            <span className="text-[15px] font-bold tracking-tight">FLIPSCALE</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="rounded-md p-1.5 text-brand-900/60 transition hover:bg-paper hover:text-brand-900" aria-label="Cerrar menú">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <nav className="flex-1 space-y-1 px-3 py-4">
          <Link href="/dashboard" onClick={() => setSidebarOpen(false)} className="flex items-center gap-3 rounded-md bg-brand-900/5 px-3 py-2.5 text-sm font-semibold text-brand-900 transition">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 17l6-6 4 4 8-8" /><path strokeLinecap="round" strokeLinejoin="round" d="M14 7h7v7" /></svg>
            Dashboard
          </Link>
          <button onClick={() => setToolsOpen(!toolsOpen)} className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-text-secondary transition hover:bg-paper hover:text-brand-900">
            <span className="flex items-center gap-3">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-2.572-1.065c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              Herramientas
            </span>
            <svg className={`h-4 w-4 transition-transform duration-300 ${toolsOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
          </button>
          <div className={`overflow-hidden transition-all duration-300 ${toolsOpen ? 'max-h-40' : 'max-h-0'}`}>
            <div className="ml-6 space-y-1 border-l border-brand-900/10 pl-3">
              {[{ label: 'Metadatos', href: '/tools' }, { label: 'Descripciones IA', href: '/tools/description' }].map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)} className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-text-secondary transition hover:bg-paper hover:text-brand-900">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      </aside>

      {/* HEADER */}
      <header className="sticky top-0 z-30 border-b border-brand-900/10 bg-paper/80 backdrop-blur-md">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="flex items-center gap-3 rounded-md p-1.5 transition hover:bg-paper" aria-label="Abrir menú">
              <Logo className="h-7 w-7 text-brand-900" />
              <span className="hidden text-[15px] font-bold tracking-tight text-brand-900 sm:block">FLIPSCALE</span>
            </button>
            <div className="mx-1 h-8 w-px bg-brand-900/10" />
            <div className="relative flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-900 text-sm font-bold text-paper">
                {(user?.email || 'U').charAt(0).toUpperCase()}
              </div>
              <p className="hidden text-sm font-semibold text-brand-900 sm:block">{user?.email}</p>
              <button onClick={() => setSettingsOpen(!settingsOpen)} className="rounded-md p-2 text-brand-900/60 transition hover:bg-paper hover:text-brand-900" aria-label="Ajustes">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-2.572-1.065c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </button>
              {settingsOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setSettingsOpen(false)} />
                  <div className="absolute left-0 top-12 z-20 w-60 rounded-lg border border-brand-900/10 bg-white p-2 shadow-2xl shadow-brand-900/10">
                    <div className="px-3 py-2 text-xs font-bold uppercase tracking-widest text-brand-900/40">Cuenta</div>
                    <Link href="/pricing" onClick={() => setSettingsOpen(false)} className="block rounded-md px-3 py-2.5 text-sm font-medium text-text-secondary transition hover:bg-paper hover:text-brand-900">Plan</Link>
                    <Link href="/" onClick={() => setSettingsOpen(false)} className="block rounded-md px-3 py-2.5 text-sm font-medium text-text-secondary transition hover:bg-paper hover:text-brand-900">Ir a la web</Link>
                    <div className="my-1 h-px bg-brand-900/10" />
                    <button onClick={handleSignOut} className="block w-full rounded-md px-3 py-2.5 text-left text-sm font-medium text-expense transition hover:bg-expense/5">Cerrar sesión</button>
                  </div>
                </>
              )}
            </div>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="rounded-md bg-brand-900 px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-brand-800">
            {showForm ? 'Cerrar' : '+ Añadir'}
          </button>
        </div>
      </header>

      {/* MAIN */}
      <main className="px-4 py-6 sm:px-6 sm:py-8">
        {justUpgraded && (
          <div className="mb-6 flex items-center justify-between rounded-lg border border-profit/30 bg-profit/5 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-profit/20"><svg className="h-5 w-5 text-profit" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg></div>
              <p className="text-sm font-bold text-profit">Pago completado. Tu licencia está activa.</p>
            </div>
            <button onClick={() => setJustUpgraded(false)} className="rounded-md p-2 text-brand-900/60 transition hover:bg-paper hover:text-brand-900" aria-label="Cerrar"><svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg></button>
          </div>
        )}

        {showForm && (
          <form onSubmit={handleSubmit} className="mb-6 rounded-lg border border-brand-900/10 bg-white p-4 sm:p-6">
            <div className="grid gap-4 md:grid-cols-5">
              <div><label className="mb-1.5 block text-xs font-medium text-text-secondary">Tipo</label>
                <select value={formType} onChange={(e) => { setFormType(e.target.value); setFormCategory(CATEGORIES[e.target.value][0]); }} className="w-full rounded-md border border-brand-900/15 bg-white px-3 py-2 text-sm text-brand-900 outline-none focus:border-brand-900 focus:ring-2 focus:ring-brand-900/10"><option value="ingreso">Ingreso</option><option value="gasto">Gasto</option></select></div>
              <div><label className="mb-1.5 block text-xs font-medium text-text-secondary">Plataforma</label>
                <select value={formCategory} onChange={(e) => setFormCategory(e.target.value)} className="w-full rounded-md border border-brand-900/15 bg-white px-3 py-2 text-sm capitalize text-brand-900 outline-none focus:border-brand-900 focus:ring-2 focus:ring-brand-900/10">{CATEGORIES[formType].map((cat) => <option key={cat} value={cat}>{(PLATFORM[cat] || PLATFORM.otra).label}</option>)}</select></div>
              <div><label className="mb-1.5 block text-xs font-medium text-text-secondary">Importe (€)</label>
                <input value={formAmount} onChange={(e) => setFormAmount(e.target.value)} placeholder="4,99" className="w-full rounded-md border border-brand-900/15 bg-white px-3 py-2 text-sm text-brand-900 outline-none placeholder:text-brand-900/30 focus:border-brand-900 focus:ring-2 focus:ring-brand-900/10" /></div>
              <div><label className="mb-1.5 block text-xs font-medium text-text-secondary">Nota</label>
                <input value={formNote} onChange={(e) => setFormNote(e.target.value)} placeholder="opcional" className="w-full rounded-md border border-brand-900/15 bg-white px-3 py-2 text-sm text-brand-900 outline-none placeholder:text-brand-900/30 focus:border-brand-900 focus:ring-2 focus:ring-brand-900/10" /></div>
              <div className="flex items-end"><button type="submit" disabled={saving} className="w-full rounded-md bg-brand-900 px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-brand-800 disabled:opacity-60">{saving ? 'Guardando…' : 'Guardar'}</button></div>
            </div>
          </form>
        )}

        {/* RESUMEN */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-serif text-3xl tracking-tight text-brand-900 md:text-4xl">Tu resumen</h2>
          <div className="flex gap-1 rounded-md bg-paper p-1">
            {['day', 'week', 'month', 'year'].map((p) => (
              <button key={p} onClick={() => setPeriod(p)} className={`rounded-[4px] px-3 sm:px-4 py-1.5 text-xs font-semibold transition ${period === p ? 'bg-white text-brand-900 shadow-sm' : 'text-text-secondary hover:text-brand-900'}`}>
                {p === 'day' ? 'Día' : p === 'week' ? 'Semana' : p === 'month' ? 'Mes' : 'Año'}
              </button>
            ))}
          </div>
        </div>

        {/* KPIs */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard title="Beneficio" value={money(kpis.beneficio)} color={kpis.beneficio >= 0 ? CHART.profit : CHART.expense} data={chartData.series} dataKey="beneficio" onClick={() => setSelectedKpi('beneficio')} />
          <StatCard title="Ingresos" value={money(kpis.ingresos)} color={CHART.revenue} data={chartData.series} dataKey="ingresos" onClick={() => setSelectedKpi('ingresos')} />
          <StatCard title="Gastos" value={money(kpis.gastos)} color={CHART.expense} data={chartData.series} dataKey="gastos" onClick={() => setSelectedKpi('gastos')} />
          <StatCard title="Margen" value={pct(kpis.margen)} color={CHART.orders} data={chartData.series} dataKey="margen" onClick={() => setSelectedKpi('margen')} />
          <StatCard title="Ticket medio" value={money(kpis.ticketMedio)} color={CHART.orders} data={chartData.series} dataKey="ticket" onClick={() => setSelectedKpi('ticket')} />
          <StatCard title="Movimientos" value={String(kpis.transacciones)} color={CHART.orders} data={chartData.series} dataKey="count" onClick={() => setSelectedKpi('movimientos')} />
        </div>

        {/* ACTIVIDAD POR PLATAFORMA */}
        <div className="mb-8 rounded-lg border border-brand-900/10 bg-white p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-serif text-xl tracking-tight text-brand-900 md:text-2xl">Actividad por plataforma</h3>
            <span className="text-xs text-brand-900/40">{periodLabel}</span>
          </div>
          <div className="h-72 sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData.flow} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <defs>
                  {chartData.platforms.map((p) => {
                    const color = (PLATFORM[p] || PLATFORM.otra).color;
                    return <linearGradient key={p} id={`big-${p}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity="0.2" /><stop offset="100%" stopColor={color} stopOpacity="0" /></linearGradient>;
                  })}
                </defs>
                <CartesianGrid stroke={CHART.grid} strokeOpacity="0.06" vertical={false} />
                <XAxis dataKey="date" tick={{ fill: CHART.axis, fontSize: 11 }} axisLine={false} tickLine={false} minTickGap={32} />
                <YAxis tick={{ fill: CHART.axis, fontSize: 11 }} axisLine={false} tickLine={false} width={56} tickFormatter={moneyShort} />
                <Tooltip content={<ChartTooltip />} cursor={{ stroke: CHART.grid, strokeOpacity: 0.2 }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                {chartData.platforms.map((p) => (
                  <Area key={p} type="monotone" dataKey={p} name={(PLATFORM[p] || PLATFORM.otra).label} stroke={(PLATFORM[p] || PLATFORM.otra).color} strokeWidth="2" fill={`url(#big-${p})`} dot={false} activeDot={{ r: 4, strokeWidth: 2, stroke: '#fff' }} />
                ))}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* DESGLOSES */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Rendimiento por plataforma (tabla seria) */}
          <div className="rounded-lg border border-brand-900/10 bg-white">
            <div className="border-b border-brand-900/10 px-6 py-4"><h3 className="font-serif text-xl tracking-tight text-brand-900 md:text-2xl">Rendimiento por plataforma</h3></div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-brand-900/10 text-left text-[11px] font-bold uppercase tracking-widest text-brand-900/40">
                    <th className="px-6 py-3">Plataforma</th>
                    <th className="px-6 py-3 text-right">Ingresos</th>
                    <th className="px-6 py-3 text-right">Gastos</th>
                    <th className="px-6 py-3 text-right">Beneficio</th>
                  </tr>
                </thead>
                <tbody>
                  {platformBreakdown.map((p) => (
                    <tr key={p.name} className="border-b border-brand-900/5 transition last:border-0 hover:bg-paper">
                      <td className="px-6 py-3"><span className="flex items-center gap-2.5 capitalize text-brand-900"><PlatformIcon name={p.name} size={18} />{p.name}</span></td>
                      <td className="font-mono-nums px-6 py-3 text-right text-text-secondary">{money(p.ingresos)}</td>
                      <td className="font-mono-nums px-6 py-3 text-right text-text-secondary">{money(p.gastos)}</td>
                      <td className={`font-mono-nums px-6 py-3 text-right font-bold ${p.beneficio >= 0 ? 'text-profit' : 'text-expense'}`}>{money(p.beneficio)}</td>
                    </tr>
                  ))}
                  {platformBreakdown.length === 0 && <tr><td colSpan={4} className="py-8 text-center text-sm text-brand-900/40">Sin datos en este período</td></tr>}
                </tbody>
              </table>
            </div>
          </div>

          {/* Ingresos vs gastos */}
          <div className="rounded-lg border border-brand-900/10 bg-white p-4 sm:p-6">
            <h3 className="mb-4 font-serif text-xl tracking-tight text-brand-900 md:text-2xl">Ingresos vs gastos</h3>
            <div className="h-72 sm:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={platformBreakdown} layout="vertical" margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke={CHART.grid} strokeOpacity="0.06" horizontal={false} />
                  <XAxis type="number" tick={{ fill: CHART.axis, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={moneyShort} />
                  <YAxis dataKey="name" type="category" tick={{ fill: CHART.axis, fontSize: 11, textTransform: 'capitalize' }} axisLine={false} tickLine={false} width={80} />
                  <Tooltip content={<ChartTooltip />} cursor={{ fill: CHART.grid, fillOpacity: 0.04 }} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="ingresos" name="Ingresos" fill={CHART.revenue} radius={[0, 4, 4, 0]} maxBarSize={18} />
                  <Bar dataKey="gastos" name="Gastos" fill={CHART.expense} radius={[0, 4, 4, 0]} maxBarSize={18} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* TRANSACCIONES */}
        <div className="mt-8 overflow-hidden rounded-lg border border-brand-900/10 bg-white">
          <div className="border-b border-brand-900/10 px-6 py-4"><h3 className="font-serif text-xl tracking-tight text-brand-900 md:text-2xl">Transacciones</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-brand-900/10 text-left text-[11px] font-bold uppercase tracking-widest text-brand-900/40">
                  <th className="px-6 py-3">Concepto</th>
                  <th className="px-6 py-3">Plataforma</th>
                  <th className="px-6 py-3">Fecha</th>
                  <th className="px-6 py-3 text-right">Importe</th>
                </tr>
              </thead>
              <tbody>
                {transactions.slice(0, 20).map((t) => (
                  <tr key={t.id} className="border-b border-brand-900/5 transition last:border-0 hover:bg-paper">
                    <td className="px-6 py-3">
                      <span className="flex items-center gap-2.5">
                        <span className={`h-1.5 w-1.5 rounded-full ${t.type === 'ingreso' ? 'bg-profit' : 'bg-expense'}`} />
                        <span className="text-brand-900">{t.note || (t.type === 'ingreso' ? 'Venta' : 'Gasto')}</span>
                      </span>
                    </td>
                    <td className="px-6 py-3"><span className="flex items-center gap-2 capitalize text-text-secondary"><PlatformIcon name={String(t.category).toLowerCase()} size={18} />{t.category}</span></td>
                    <td className="font-mono-nums px-6 py-3 text-text-secondary">{new Date(t.created_at).toLocaleDateString('es-ES')}</td>
                    <td className={`font-mono-nums px-6 py-3 text-right font-bold ${t.type === 'ingreso' ? 'text-profit' : 'text-expense'}`}>{t.type === 'ingreso' ? '+' : '−'}{money(Number(t.amount))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* MODAL */}
      {selectedKpi && (
        <KpiModal
          kpi={selectedKpi}
          onClose={() => setSelectedKpi(null)}
          series={chartData.series}
          breakdown={platformBreakdown}
          transactions={filteredTransactions}
        />
      )}
    </div>
  );
}