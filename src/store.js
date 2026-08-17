const users = new Map([
  ['u1', { id: 'u1', name: 'Ada' }],
  ['u2', { id: 'u2', name: 'Linus' }],
]);

const todos = new Map([
  ['t1', { id: 't1', ownerId: 'u1', title: 'Review pull request', completed: false }],
  ['t2', { id: 't2', ownerId: 'u2', title: 'Write release notes', completed: true }],
]);

export const store = {
  getUser(id) {
    return users.get(id) ?? null;
  },
  getTodo(id) {
    return todos.get(id) ?? null;
  },
  listTodos(ownerId) {
    return [...todos.values()].filter((todo) => todo.ownerId === ownerId);
  },
  saveTodo(todo) {
    todos.set(todo.id, todo);
    return todo;
  },
};

