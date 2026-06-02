export type Priority = 'alta' | 'media' | 'baja';
export type FilterType = 'todas' | 'pendientes' | 'completadas';
export type CategoryType = 'personal' | 'trabajo' | 'salud' | 'otro';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  category: CategoryType;
  createdAt: Date;
  dueDate?: string;
}
