import test from 'node:test';
import assert from 'node:assert/strict';
import { createTodo, ForbiddenError, InputError, listTodos, NotFoundError, updateTodo } from '../src/todos.js';

test('lists only the current user\'s todos', () => {
  assert.deepEqual(listTodos('u1').map((todo) => todo.id), ['t1']);
});

test('validates a new todo title', () => {
  assert.throws(() => createTodo('u1', { title: '   ' }), InputError);
});

test('prevents a user from editing another user\'s todo', () => {
  assert.throws(() => updateTodo('u1', 't2', { completed: false }), ForbiddenError);
});

test('reports a missing todo', () => {
  assert.throws(() => updateTodo('u1', 'missing', { completed: true }), NotFoundError);
});

