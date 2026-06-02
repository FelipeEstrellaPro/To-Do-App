'use client';

import { useState } from 'react';
import { Todo } from '@/types/todo';

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

const PRI: Record<string, string>  = { alta: 'badge badge-high', media: 'badge badge-medium', baja: 'badge badge-low' };
const PRI_L: Record<string, string> = { alta: '🔴 Alta', media: '🟡 Media', baja: '🟢 Baja' };
const CAT_I: Record<string, string> = { personal: '👤', trabajo: '💼', salud: '❤️', otro: '📌' };
const CAT_L: Record<string, string> = { personal: 'Personal', trabajo: 'Trabajo', salud: 'Salud', otro: 'Otro' };

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: Props) {
  const [editing, setEditing]   = useState(false);
  const [txt, setTxt]           = useState(todo.text);
  const [leaving, setLeaving]   = useState(false);

  const saveEdit = () => {
    if (txt.trim() && txt !== todo.text) onEdit(todo.id, txt);
    setEditing(false);
  };

  const handleDelete = () => {
    setLeaving(true);
    setTimeout(() => onDelete(todo.id), 250);
  };

  const isOverdue = todo.dueDate && !todo.completed && new Date(todo.dueDate) < new Date();

  return (
    <div
      className={`todo-item ${todo.completed ? 'done' : ''}`}
      style={{ opacity: leaving ? 0 : undefined, transform: leaving ? 'scale(0.96)' : undefined, transition: 'opacity 0.25s, transform 0.25s' }}
    >
      {/* Checkbox */}
      <input
        id={`chk-${todo.id}`}
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="chk"
        style={{ marginTop: '2px' }}
      />

      {/* Texto + badges */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {editing ? (
          <input
            id={`edit-${todo.id}`}
            autoFocus
            type="text"
            value={txt}
            onChange={e => setTxt(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={e => {
              if (e.key === 'Enter') saveEdit();
              if (e.key === 'Escape') { setTxt(todo.text); setEditing(false); }
            }}
            className="edit-input"
          />
        ) : (
          <p
            className="todo-text"
            onDoubleClick={() => !todo.completed && setEditing(true)}
            title={todo.completed ? '' : 'Doble clic para editar'}
          >
            {todo.text}
          </p>
        )}

        {/* Badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '6px' }}>
          <span className={PRI[todo.priority]}>{PRI_L[todo.priority]}</span>
          <span className="badge badge-cat">{CAT_I[todo.category]} {CAT_L[todo.category]}</span>
          {todo.dueDate && (
            <span className={`badge ${isOverdue ? 'badge-overdue' : 'badge-date'}`}>
              📅 {new Date(todo.dueDate + 'T00:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}
              {isOverdue && ' ⚠️'}
            </span>
          )}
        </div>
      </div>

      {/* Acciones */}
      <div style={{ display: 'flex', gap: '2px', marginTop: '1px' }}>
        {!todo.completed && (
          <button
            id={`edit-btn-${todo.id}`}
            className="action-btn edit"
            onClick={() => setEditing(true)}
            title="Editar"
          >
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
        )}
        <button
          id={`del-btn-${todo.id}`}
          className="action-btn del"
          onClick={handleDelete}
          title="Eliminar"
        >
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
