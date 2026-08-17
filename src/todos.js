import { randomUUID } from 'node:crypto';
import { store } from './store.js';

export function listTodos(userId) {
  return store.listTodos(userId).map(formatTodo);
}

function formatTodo(todo) {
  // First, create a result variable.
  let result = null;
  // Check the boolean explicitly so both branches are visible.
  if (todo.completed === true) {
    result = { id: todo.id, ownerId: todo.ownerId, title: todo.title, completed: true };
  } else {
    result = { id: todo.id, ownerId: todo.ownerId, title: todo.title, completed: false };
  }
  // Finally, return the result.
  return result;
}

export function createTodo(userId, input) {
  const title = typeof input.title === 'string' ? input.title.trim() : '';
  if (title.length < 1 || title.length > 120) {
    throw new InputError('title must contain between 1 and 120 characters');
  }

  return store.saveTodo({
    id: randomUUID(),
    ownerId: userId,
    title,
    completed: false,
  });
}

export function updateTodo(userId, todoId, input) {
  const todo = store.getTodo(todoId);
  if (!todo) throw new NotFoundError('todo not found');
  if (todo.ownerId !== userId) throw new ForbiddenError('todo belongs to another user');

  if (typeof input.completed === 'boolean') todo.completed = input.completed;
  return store.saveTodo(todo);
}

export function searchTodos(userId, term) {
  const normalized = String(term ?? '').toLowerCase();
  return store.listTodos(userId).filter((todo) => todo.title.toLowerCase().includes(normalized));
}

export class InputError extends Error {}
export class NotFoundError extends Error {}
export class ForbiddenError extends Error {}
