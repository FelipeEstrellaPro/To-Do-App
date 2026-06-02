'use client';

interface StatsCardProps {
  stats: { total: number; completed: number; pending: number };
}

export default function StatsCard({ stats }: StatsCardProps) {
  const percentage = stats.total > 0
    ? Math.round((stats.completed / stats.total) * 100)
    : 0;

  return (
    <div className="glass rounded-2xl p-5 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-white">Tu progreso</h2>
          <p className="text-sm text-slate-400 mt-0.5">
            {stats.completed} de {stats.total} tareas completadas
          </p>
        </div>
        <div className="relative w-16 h-16">
          <svg className="w-16 h-16 -rotate-90" viewBox="0 0 36 36">
            <circle
              cx="18" cy="18" r="15.9155"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="3"
            />
            <circle
              cx="18" cy="18" r="15.9155"
              fill="none"
              stroke="url(#grad)"
              strokeWidth="3"
              strokeDasharray={`${percentage} ${100 - percentage}`}
              strokeLinecap="round"
              style={{ transition: 'stroke-dasharray 0.5s ease' }}
            />
            <defs>
              <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white">
            {percentage}%
          </span>
        </div>
      </div>

      {/* Barra de progreso */}
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${percentage}%`,
            background: 'linear-gradient(90deg, #8b5cf6, #ec4899)',
            boxShadow: '0 0 10px rgba(139, 92, 246, 0.5)',
          }}
        />
      </div>

      {/* Mini stats */}
      <div className="grid grid-cols-3 gap-3 mt-4">
        <div className="text-center">
          <p className="text-2xl font-bold gradient-text">{stats.total}</p>
          <p className="text-xs text-slate-500 mt-0.5">Total</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-yellow-400">{stats.pending}</p>
          <p className="text-xs text-slate-500 mt-0.5">Pendientes</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-emerald-400">{stats.completed}</p>
          <p className="text-xs text-slate-500 mt-0.5">Completadas</p>
        </div>
      </div>
    </div>
  );
}
