'use client';

import { useTodos } from '@/hooks/useTodos';
import AddTodoForm from '@/components/AddTodoForm';
import FilterBar from '@/components/FilterBar';
import TodoList from '@/components/TodoList';

export default function HomePage() {
  const {
    todos,
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    stats,
    isLoaded,
  } = useTodos();

  const pct = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="app-card anim-scale-in">
      {/* ── Cabecera ── */}
      <header className="card-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
          <div>
            <h1 style={{ fontSize: '26px', fontWeight: 800, letterSpacing: '-0.5px' }}>
              <span className="grad">TaskFlow</span>
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--muted)', marginTop: '3px' }}>
              Organiza tu día ✦
            </p>
          </div>
          {/* Contador circular */}
          <div style={{ position: 'relative', width: 52, height: 52 }}>
            <svg width="52" height="52" viewBox="0 0 52 52" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="26" cy="26" r="21" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3.5" />
              <circle
                cx="26" cy="26" r="21"
                fill="none"
                stroke="url(#hg)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray={`${(pct / 100) * 131.9} 131.9`}
                style={{ transition: 'stroke-dasharray 0.6s cubic-bezier(.22,1,.36,1)' }}
              />
              <defs>
                <linearGradient id="hg" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#7c3aed" />
                  <stop offset="100%" stopColor="#db2777" />
                </linearGradient>
              </defs>
            </svg>
            <span style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '12px', fontWeight: 700, color: 'var(--text)'
            }}>
              {pct}%
            </span>
          </div>
        </div>

        {/* Mini stats */}
        <div style={{ display: 'flex', gap: '20px' }}>
          {[
            { label: 'Total', value: stats.total, color: 'var(--purple)' },
            { label: 'Pendientes', value: stats.pending, color: '#fbbf24' },
            { label: 'Listas', value: stats.completed, color: '#4ade80' },
          ].map(s => (
            <div key={s.label}>
              <p style={{ fontSize: '20px', fontWeight: 700, color: s.color }}>{s.value}</p>
              <p style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '1px' }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        {stats.total > 0 && (
          <div className="progress-bar-track" style={{ marginTop: '14px' }}>
            <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
          </div>
        )}
      </header>

      {/* ── Cuerpo ── */}
      <main className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {/* Formulario */}
        <AddTodoForm onAdd={addTodo} />

        {/* Filtros + búsqueda */}
        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          stats={stats}
          onClearCompleted={clearCompleted}
        />

        {/* Lista */}
        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
          isLoaded={isLoaded}
          filter={filter}
        />
      </main>
    </div>
  );
}
