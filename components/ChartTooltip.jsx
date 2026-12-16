// Tooltip Recharts con el lenguaje visual del dashboard de la landing
export function ChartTooltip({ active, payload, label, suffix = '€' }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-brand-900/10 bg-white px-4 py-3 shadow-2xl shadow-brand-900/10">
      {label && (
        <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-text-secondary">
          {label}
        </p>
      )}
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