class TodoController {
  constructor(todoUseCase) {
    this.todoUseCase = todoUseCase;
  }

  async create(req, res) {
    try {
      const todo = await this.todoUseCase.createTodo(req.body.title);
      res.status(201).json(todo.toJSON());
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async getAll(req, res) {
    const todos = await this.todoUseCase.getAllTodos();
    res.json(todos.map((t) => t.toJSON()));
  }

  async getById(req, res) {
    try {
      const todo = await this.todoUseCase.getTodoById(req.params.id);
      res.json(todo.toJSON());
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  }

  async update(req, res) {
    try {
      const todo = await this.todoUseCase.updateTodo(req.params.id, req.body);
      res.json(todo.toJSON());
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  }

  async delete(req, res) {
    try {
      await this.todoUseCase.deleteTodo(req.params.id);
      res.status(204).send();
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  }
}

module.exports = TodoController;
