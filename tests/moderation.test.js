'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { startTestServer } = require('./helpers');
const { openDb } = require('../src/db');
const { createApp } = require('../src/app');

const PIN = '1234';
const mod = { 'x-moderator-pin': PIN };

let server;
test.beforeEach(async () => {
  server = await startTestServer({ pin: PIN });
});
test.afterEach(async () => {
  await server.close();
});

const ask = async (text) => (await server.request('POST', '/api/questions', { body: { text } })).body;

test('moderator routes answer 401 without the right PIN', async () => {
  const none = await server.request('GET', '/api/moderator/questions');
  const wrong = await server.request('GET', '/api/moderator/questions', { headers: { 'x-moderator-pin': '0000' } });
  assert.equal(none.status, 401);
  assert.equal(wrong.status, 401);
  const patch = await server.request('PATCH', '/api/moderator/questions/1', { body: { status: 'hidden' } });
  assert.equal(patch.status, 401);
});

test('the moderator sees every question, including hidden ones', async () => {
  const q = await ask('Hide me');
  await server.request('PATCH', `/api/moderator/questions/${q.id}`, { headers: mod, body: { status: 'hidden' } });
  const list = await server.request('GET', '/api/moderator/questions', { headers: mod });
  assert.equal(list.status, 200);
  assert.equal(list.body.length, 1);
  assert.equal(list.body[0].status, 'hidden');
});

test('an answered question stays visible and is marked as answered', async () => {
  const q = await ask('Answer me');
  const patched = await server.request('PATCH', `/api/moderator/questions/${q.id}`, { headers: mod, body: { status: 'answered' } });
  assert.equal(patched.status, 200);

  const list = await server.request('GET', '/api/questions');
  assert.equal(list.body.length, 1);
  assert.equal(list.body[0].answered, true);
});

test('a hidden question is not shown to attendees and cannot be voted on', async () => {
  const q = await ask('Secret');
  await server.request('PATCH', `/api/moderator/questions/${q.id}`, { headers: mod, body: { status: 'hidden' } });

  const list = await server.request('GET', '/api/questions');
  assert.equal(list.body.length, 0);
  const vote = await server.request('POST', `/api/questions/${q.id}/votes`, { headers: { 'x-voter-id': 'a' } });
  assert.equal(vote.status, 404);
});

test('a hidden question keeps its votes when it is shown again', async () => {
  const q = await ask('Keep my votes');
  await server.request('POST', `/api/questions/${q.id}/votes`, { headers: { 'x-voter-id': 'a' } });
  await server.request('PATCH', `/api/moderator/questions/${q.id}`, { headers: mod, body: { status: 'hidden' } });
  await server.request('PATCH', `/api/moderator/questions/${q.id}`, { headers: mod, body: { status: 'open' } });

  const list = await server.request('GET', '/api/questions');
  assert.equal(list.body[0].votes, 1);
  assert.equal(list.body[0].answered, false);
});

test('an unknown status is rejected and an unknown question returns 404', async () => {
  const q = await ask('Status check');
  const bad = await server.request('PATCH', `/api/moderator/questions/${q.id}`, { headers: mod, body: { status: 'deleted' } });
  assert.equal(bad.status, 400);
  const missing = await server.request('PATCH', '/api/moderator/questions/999', { headers: mod, body: { status: 'hidden' } });
  assert.equal(missing.status, 404);
});

test('without a configured PIN the app generates a 4-digit one and it works', async () => {
  const app = createApp({ db: openDb(':memory:') });
  assert.match(app.locals.moderatorPin, /^\d{4}$/);

  const generated = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const base = `http://127.0.0.1:${generated.address().port}`;
  const ok = await fetch(`${base}/api/moderator/questions`, { headers: { 'x-moderator-pin': app.locals.moderatorPin } });
  const denied = await fetch(`${base}/api/moderator/questions`);
  generated.closeAllConnections();
  await new Promise((resolve) => generated.close(resolve));

  assert.equal(ok.status, 200);
  assert.equal(denied.status, 401);
});
