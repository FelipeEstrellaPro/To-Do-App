'use client';

import { useState } from 'react';
import { Priority, CategoryType } from '@/types/todo';

interface AddTodoFormProps {
  onAdd: (text: string, priority: Priority, category: CategoryType, dueDate?: string) => void;
}

const PRIORITIES: { v: Priority; label: string }[] = [
  { v: 'alta',  label: '🔴 Alta' },
  { v: 'media', label: '🟡 Media' },
  { v: 'baja',  label: '🟢 Baja' },
];

const CATEGORIES: { v: CategoryType; label: string }[] = [
  { v: 'personal', label: '👤 Personal' },
  { v: 'trabajo',  label: '💼 Trabajo' },
  { v: 'salud',    label: '❤️ Salud' },
  { v: 'otro',     label: '📌 Otro' },
];

export default function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [text, setText]         = useState('');
  const [priority, setPriority] = useState<Priority>('media');
  const [category, setCategory] = useState<CategoryType>('personal');
  const [dueDate, setDueDate]   = useState('');
  const [open, setOpen]         = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, priority, category, dueDate || undefined);
    setText(''); setDueDate(''); setPriority('media'); setCategory('personal'); setOpen(false);
  };

  return (
    <form onSubmit={submit}>
      {/* Fila principal */}
      <div style={{ display: 'flex', gap: '8px' }}>
        <input
          id="todo-input"
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Añadir nueva tarea…"
          className="todo-input"
          style={{ flex: 1 }}
          autoComplete="off"
        />
        <button
          id="toggle-opts-btn"
          type="button"
          onClick={() => setOpen(!open)}
          className="opts-btn"
          title="Opciones"
        >
          <svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
        </button>
        <button
          id="add-todo-btn"
          type="submit"
          disabled={!text.trim()}
          className="btn-primary"
        >
          Agregar
        </button>
      </div>

      {/* Opciones extra */}
      {open && (
        <div className="opts-grid">
          <div>
            <p className="opts-label">Prioridad</p>
            <div className="chip-group">
              {PRIORITIES.map(p => (
                <button
                  key={p.v}
                  type="button"
                  id={`pri-${p.v}`}
                  onClick={() => setPriority(p.v)}
                  className={`chip ${priority === p.v ? 'active-chip' : ''}`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="opts-label">Categoría</p>
            <div className="chip-group">
              {CATEGORIES.map(c => (
                <button
                  key={c.v}
                  type="button"
                  id={`cat-${c.v}`}
                  onClick={() => setCategory(c.v)}
                  className={`chip ${category === c.v ? 'active-chip' : ''}`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="opts-label">Fecha límite</p>
            <input
              id="due-date-input"
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              className="date-input"
            />
          </div>
        </div>
      )}
    </form>
  );
}
