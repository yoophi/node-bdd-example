const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

Given('Todo API 서버가 실행 중이다', function () {
  // world.js에서 app이 이미 생성됨
  assert.ok(this.app);
});

Given('{string} 제목의 Todo가 존재한다', async function (title) {
  const res = await this.request
    .post('/api/todos')
    .send({ title })
    .set('Content-Type', 'application/json');
  this.lastCreatedTodo = res.body;
});

When('{string} 제목으로 Todo를 생성한다', async function (title) {
  this.response = await this.request
    .post('/api/todos')
    .send({ title })
    .set('Content-Type', 'application/json');
  this.lastCreatedTodo = this.response.body;
});

When('빈 제목으로 Todo를 생성한다', async function () {
  this.response = await this.request
    .post('/api/todos')
    .send({ title: '' })
    .set('Content-Type', 'application/json');
});

When('모든 Todo를 조회한다', async function () {
  this.response = await this.request.get('/api/todos');
});

When('해당 Todo를 ID로 조회한다', async function () {
  this.response = await this.request.get(
    `/api/todos/${this.lastCreatedTodo.id}`,
  );
});

When('존재하지 않는 ID로 Todo를 조회한다', async function () {
  this.response = await this.request.get(
    '/api/todos/non-existent-id',
  );
});

When('해당 Todo를 완료 상태로 변경한다', async function () {
  this.response = await this.request
    .patch(`/api/todos/${this.lastCreatedTodo.id}`)
    .send({ completed: true })
    .set('Content-Type', 'application/json');
});

When('해당 Todo의 제목을 {string}으로 변경한다', async function (newTitle) {
  this.response = await this.request
    .patch(`/api/todos/${this.lastCreatedTodo.id}`)
    .send({ title: newTitle })
    .set('Content-Type', 'application/json');
});

When('해당 Todo를 삭제한다', async function () {
  this.response = await this.request.delete(
    `/api/todos/${this.lastCreatedTodo.id}`,
  );
});

When('존재하지 않는 ID로 Todo를 삭제한다', async function () {
  this.response = await this.request.delete(
    '/api/todos/non-existent-id',
  );
});

Then('응답 상태 코드는 {int}이다', function (statusCode) {
  assert.strictEqual(this.response.status, statusCode);
});

Then('응답 본문에 {string} 제목이 포함되어 있다', function (title) {
  assert.strictEqual(this.response.body.title, title);
});

Then('응답 본문의 completed 값은 true이다', function () {
  assert.strictEqual(this.response.body.completed, true);
});

Then('응답 본문의 completed 값은 false이다', function () {
  assert.strictEqual(this.response.body.completed, false);
});

Then('응답 본문에 {int}개의 Todo가 포함되어 있다', function (count) {
  assert.strictEqual(this.response.body.length, count);
});

Then('모든 Todo를 조회하면 {int}개의 Todo가 반환된다', async function (count) {
  const res = await this.request.get('/api/todos');
  assert.strictEqual(res.body.length, count);
});
