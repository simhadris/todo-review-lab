import http from 'node:http';
import { createTodo, ForbiddenError, InputError, listTodos, NotFoundError, searchTodos, updateTodo } from './todos.js';

function send(response, status, body) {
  response.writeHead(status, { 'content-type': 'application/json' });
  response.end(JSON.stringify(body));
}

async function readJson(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  return chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {};
}

export function createServer() {
  return http.createServer(async (request, response) => {
    try {
      const userId = request.headers['x-user-id'];
      if (!userId) return send(response, 401, { error: 'x-user-id header is required' });

      const url = new URL(request.url, 'http://localhost');
      if (request.method === 'GET' && url.pathname === '/todos') {
        return send(response, 200, listTodos(userId));
      }
      if (request.method === 'GET' && url.pathname === '/todos/search') {
        return send(response, 200, searchTodos(userId, url.searchParams.get('q')));
      }
      if (request.method === 'POST' && url.pathname === '/todos') {
        return send(response, 201, createTodo(userId, await readJson(request)));
      }
      const match = url.pathname.match(/^\/todos\/([^/]+)$/);
      if (request.method === 'PATCH' && match) {
        return send(response, 200, updateTodo(userId, match[1], await readJson(request)));
      }
      return send(response, 404, { error: 'route not found' });
    } catch (error) {
      if (error instanceof InputError) return send(response, 400, { error: error.message });
      if (error instanceof NotFoundError) return send(response, 404, { error: error.message });
      if (error instanceof ForbiddenError) return send(response, 403, { error: error.message });
      return send(response, 500, { error: 'internal server error' });
    }
  });
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  createServer().listen(3000, () => console.log('Todo API listening on :3000'));
}

