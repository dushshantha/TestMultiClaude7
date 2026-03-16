import { randomUUID } from 'crypto';
import { Todo } from '../models/todo';

const todos: Todo[] = [];

export function getAll(): Todo[] {
  return todos;
}

export function getById(id: string): Todo | undefined {
  return todos.find((t) => t.id === id);
}

export function create(title: string): Todo {
  const todo: Todo = {
    id: randomUUID(),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  };
  todos.push(todo);
  return todo;
}

export function update(id: string, changes: Partial<Todo>): Todo | undefined {
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return undefined;
  todos[index] = { ...todos[index], ...changes, id };
  return todos[index];
}

export function remove(id: string): boolean {
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return false;
  todos.splice(index, 1);
  return true;
}

export function reset(): void {
  todos.splice(0, todos.length);
}
