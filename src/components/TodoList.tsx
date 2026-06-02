'use client';

import TodoItem from './TodoItem';
import { Todo } from '@/types/todo';

interface Props {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
  isLoaded: boolean;
  filter: string;
}

export default function TodoList({ todos, onToggle, onDelete, onEdit, isLoaded, filter }: Props) {
  if (!isLoaded) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {[1, 2, 3].map(i => (
          <div
            key={i}
            style={{
              height: '56px',
              borderRadius: '14px',
              background: 'rgba(255,255,255,0.03)',
              animation: 'pulse 1.5s ease-in-out infinite',
              animationDelay: `${i * 0.15}s`,
            }}
          />
        ))}
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <div style={{ fontSize: '42px', marginBottom: '12px' }}>
          {filter === 'completadas' ? '🎉' : filter === 'pendientes' ? '✨' : '📋'}
        </div>
        <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text)', marginBottom: '6px' }}>
          {filter === 'completadas' ? 'Nada completado aún' :
           filter === 'pendientes'  ? '¡Todo al día!' :
           'Sin tareas todavía'}
        </p>
        <p style={{ fontSize: '13px', color: 'var(--muted)' }}>
          {filter === 'pendientes'
            ? 'No tienes tareas pendientes. ¡Genial! 🎊'
            : 'Agrega tu primera tarea para comenzar.'}
        </p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
      <p style={{ textAlign: 'center', fontSize: '11px', color: 'var(--muted-2)', marginTop: '12px' }}>
        Doble clic en una tarea para editarla
      </p>
    </div>
  );
}
