import MiniSparkline from './MiniSparkline';

// KPI con el look del hero: label uppercase, número serif gigante, delta con ▲, sparkline opcional
export default function StatCard({
  label,
  value,
  suffix = '€',
  delta,
  positive = true,
  color = '#0A192F',
  spark = [],
  id,
}) {
  return (
    <div className="rounded-2xl border border-brand-900/10 bg-white p-6 shadow-2xl shadow-brand-900/10">
      <p className="text-[11px] font-bold uppercase tracking-widest text-text-secondary">{label}</p>
      <p className="font-mono-nums mt-2 font-serif text-4xl font-bold md:text-5xl" style={{ color }}>
        {Number(value || 0).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        {suffix}
      </p>
      {delta != null && (
        <p className="mt-2 text-sm font-medium" style={{ color: positive ? '#10B981' : '#EF4444' }}>
          {positive ? '▲' : '▼'} {delta}
        </p>
      )}
      {spark.length > 1 && (
        <div className="mt-4">
          <MiniSparkline data={spark} color={color} id={id} />
        </div>
      )}
    </div>
  );
}