const { v4: uuidv4 } = require('uuid');

class Todo {
  constructor({ id, title, completed = false, createdAt, updatedAt }) {
    this.id = id || uuidv4();
    this.title = title;
    this.completed = completed;
    this.createdAt = createdAt || new Date().toISOString();
    this.updatedAt = updatedAt || new Date().toISOString();
  }

  markCompleted() {
    this.completed = true;
    this.updatedAt = new Date().toISOString();
  }

  markIncomplete() {
    this.completed = false;
    this.updatedAt = new Date().toISOString();
  }

  updateTitle(title) {
    this.title = title;
    this.updatedAt = new Date().toISOString();
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      completed: this.completed,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}

module.exports = Todo;
