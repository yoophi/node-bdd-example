const fs = require('fs/promises');
const path = require('path');
const Todo = require('../../domain/Todo');
const TodoRepository = require('../../ports/output/TodoRepository');

class JsonFileTodoRepository extends TodoRepository {
  constructor(filePath) {
    super();
    this.filePath = filePath || path.join(process.cwd(), 'data', 'todos.json');
  }

  async _ensureFile() {
    try {
      await fs.access(this.filePath);
    } catch {
      await fs.mkdir(path.dirname(this.filePath), { recursive: true });
      await fs.writeFile(this.filePath, JSON.stringify([], null, 2));
    }
  }

  async _readAll() {
    await this._ensureFile();
    const data = await fs.readFile(this.filePath, 'utf-8');
    return JSON.parse(data).map((item) => new Todo(item));
  }

  async _writeAll(todos) {
    await this._ensureFile();
    await fs.writeFile(
      this.filePath,
      JSON.stringify(todos.map((t) => t.toJSON()), null, 2),
    );
  }

  async findAll() {
    return this._readAll();
  }

  async findById(id) {
    const todos = await this._readAll();
    return todos.find((t) => t.id === id) || null;
  }

  async save(todo) {
    const todos = await this._readAll();
    todos.push(todo);
    await this._writeAll(todos);
  }

  async update(todo) {
    const todos = await this._readAll();
    const index = todos.findIndex((t) => t.id === todo.id);
    if (index === -1) throw new Error('Todo not found');
    todos[index] = todo;
    await this._writeAll(todos);
  }

  async deleteById(id) {
    const todos = await this._readAll();
    const filtered = todos.filter((t) => t.id !== id);
    await this._writeAll(filtered);
  }
}

module.exports = JsonFileTodoRepository;
