const Todo = require('../domain/Todo');
const TodoUseCase = require('../ports/input/TodoUseCase');

class TodoService extends TodoUseCase {
  constructor(todoRepository) {
    super();
    this.todoRepository = todoRepository;
  }

  async createTodo(title) {
    if (!title || typeof title !== 'string' || !title.trim()) {
      throw new Error('Title is required');
    }
    const todo = new Todo({ title: title.trim() });
    await this.todoRepository.save(todo);
    return todo;
  }

  async getAllTodos() {
    return this.todoRepository.findAll();
  }

  async getTodoById(id) {
    const todo = await this.todoRepository.findById(id);
    if (!todo) {
      throw new Error('Todo not found');
    }
    return todo;
  }

  async updateTodo(id, data) {
    const todo = await this.todoRepository.findById(id);
    if (!todo) {
      throw new Error('Todo not found');
    }

    if (data.title !== undefined) {
      todo.updateTitle(data.title);
    }
    if (data.completed !== undefined) {
      data.completed ? todo.markCompleted() : todo.markIncomplete();
    }

    await this.todoRepository.update(todo);
    return todo;
  }

  async deleteTodo(id) {
    const todo = await this.todoRepository.findById(id);
    if (!todo) {
      throw new Error('Todo not found');
    }
    await this.todoRepository.deleteById(id);
  }
}

module.exports = TodoService;
