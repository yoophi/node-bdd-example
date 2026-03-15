const { setWorldConstructor, World } = require('@cucumber/cucumber');
const supertest = require('supertest');
const createApp = require('../../src/app');

class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.app = createApp();
    this.request = supertest(this.app);
    this.response = null;
    this.lastCreatedTodo = null;
  }
}

setWorldConstructor(CustomWorld);
