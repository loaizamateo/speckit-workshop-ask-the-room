'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { startTestServer } = require('./helpers');

let server;
test.beforeEach(async () => {
  server = await startTestServer();
});
test.afterEach(async () => {
  await server.close();
});

test('a submitted question appears in the list with its display name', async () => {
  const created = await server.request('POST', '/api/questions', { body: { text: 'What is Spec Kit?', author: 'Ana' } });
  assert.equal(created.status, 201);
  assert.equal(created.body.text, 'What is Spec Kit?');
  assert.equal(created.body.author, 'Ana');

  const list = await server.request('GET', '/api/questions');
  assert.equal(list.status, 200);
  assert.equal(list.body.length, 1);
  assert.equal(list.body[0].text, 'What is Spec Kit?');
});

test('a question without a display name is shown as Anonymous', async () => {
  const created = await server.request('POST', '/api/questions', { body: { text: 'Who am I?', author: '   ' } });
  assert.equal(created.status, 201);
  assert.equal(created.body.author, 'Anonymous');
});

test('empty and whitespace-only questions are rejected with a message', async () => {
  for (const text of ['', '   ', undefined]) {
    const response = await server.request('POST', '/api/questions', { body: { text } });
    assert.equal(response.status, 400);
    assert.match(response.body.error, /question/i);
  }
  const list = await server.request('GET', '/api/questions');
  assert.equal(list.body.length, 0);
});

test('a question of exactly 280 characters is accepted and 281 is rejected', async () => {
  const ok = await server.request('POST', '/api/questions', { body: { text: 'a'.repeat(280) } });
  assert.equal(ok.status, 201);
  const tooLong = await server.request('POST', '/api/questions', { body: { text: 'a'.repeat(281) } });
  assert.equal(tooLong.status, 400);
  assert.match(tooLong.body.error, /280/);
});

test('a display name longer than 40 characters is rejected', async () => {
  const response = await server.request('POST', '/api/questions', { body: { text: 'Hi', author: 'n'.repeat(41) } });
  assert.equal(response.status, 400);
});

test('the database stores no personal data beyond the display name (FR-014)', async () => {
  await server.request('POST', '/api/questions', { body: { text: 'Private?', author: 'Ana' } });
  await server.request('POST', '/api/questions/1/votes', { headers: { 'x-voter-id': 'random-browser-id' } });

  const columns = (table) => server.db.prepare(`PRAGMA table_info(${table})`).all().map((c) => c.name).sort();
  assert.deepEqual(columns('questions'), ['author', 'created_at', 'id', 'status', 'text']);
  assert.deepEqual(columns('votes'), ['question_id', 'voter_id']);
});
