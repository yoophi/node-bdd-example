const express = require('express');
const JsonFileTodoRepository = require('./adapters/output/JsonFileTodoRepository');
const TodoService = require('./application/TodoService');
const TodoController = require('./adapters/input/controllers/TodoController');
const createTodoRouter = require('./adapters/input/routes/todoRoutes');

function createApp() {
  const app = express();
  app.use(express.json());

  // Output adapter (driven)
  const todoRepository = new JsonFileTodoRepository();

  // Application service
  const todoService = new TodoService(todoRepository);

  // Input adapter (driving)
  const todoController = new TodoController(todoService);
  const todoRouter = createTodoRouter(todoController);

  app.use('/api/todos', todoRouter);

  return app;
}

module.exports = createApp;
