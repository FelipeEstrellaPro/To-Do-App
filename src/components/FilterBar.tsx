'use client';

import { FilterType } from '@/types/todo';

interface FilterBarProps {
  filter: FilterType;
  onFilterChange: (f: FilterType) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  stats: { total: number; completed: number; pending: number };
  onClearCompleted: () => void;
}

const TABS: { v: FilterType; label: string }[] = [
  { v: 'todas',       label: 'Todas' },
  { v: 'pendientes',  label: 'Pendientes' },
  { v: 'completadas', label: 'Listas' },
];

export default function FilterBar({
  filter, onFilterChange, searchQuery, onSearchChange, stats, onClearCompleted,
}: FilterBarProps) {
  const count = (v: FilterType) =>
    v === 'todas' ? stats.total : v === 'pendientes' ? stats.pending : stats.completed;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {/* Buscador */}
      <div className="search-wrap">
        <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          id="search-input"
          type="text"
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
          placeholder="Buscar tareas…"
          className="search-input"
        />
        {searchQuery && (
          <button id="clear-search-btn" className="search-clear" onClick={() => onSearchChange('')}>
            ✕
          </button>
        )}
      </div>

      {/* Tabs + limpiar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div className="filter-tabs" style={{ flex: 1 }}>
          {TABS.map(t => (
            <button
              key={t.v}
              id={`filter-${t.v}`}
              className={`filter-tab ${filter === t.v ? 'active' : ''}`}
              onClick={() => onFilterChange(t.v)}
            >
              {t.label}
              <span className="count">{count(t.v)}</span>
            </button>
          ))}
        </div>
        {stats.completed > 0 && (
          <button id="clear-completed-btn" className="clear-btn" onClick={onClearCompleted}>
            <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Limpiar ({stats.completed})
          </button>
        )}
      </div>
    </div>
  );
}
