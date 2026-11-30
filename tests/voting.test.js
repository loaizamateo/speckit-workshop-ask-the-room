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

const ask = (text) => server.request('POST', '/api/questions', { body: { text } });
const vote = (id, voter) => server.request('POST', `/api/questions/${id}/votes`, { headers: voter ? { 'x-voter-id': voter } : {} });

test('a vote increases the count by one', async () => {
  const { body: question } = await ask('Worth it?');
  const response = await vote(question.id, 'voter-a');
  assert.equal(response.status, 200);
  assert.equal(response.body.votes, 1);
});

test('the same voter cannot vote twice on the same question', async () => {
  const { body: question } = await ask('Once only?');
  await vote(question.id, 'voter-a');
  const again = await vote(question.id, 'voter-a');
  assert.equal(again.status, 409);
  assert.match(again.body.error, /already voted/i);

  const list = await server.request('GET', '/api/questions');
  assert.equal(list.body[0].votes, 1);
});

test('different voters can each vote once, and one voter can vote on different questions', async () => {
  const { body: first } = await ask('First');
  const { body: second } = await ask('Second');
  assert.equal((await vote(first.id, 'a')).status, 200);
  assert.equal((await vote(first.id, 'b')).status, 200);
  assert.equal((await vote(second.id, 'a')).status, 200);
});

test('a vote without a voter id is rejected', async () => {
  const { body: question } = await ask('No id');
  const response = await vote(question.id, null);
  assert.equal(response.status, 400);
});

test('voting on a question that does not exist returns 404', async () => {
  const response = await vote(999, 'voter-a');
  assert.equal(response.status, 404);
});

test('the list is ordered by votes, then by age', async () => {
  const { body: oldest } = await ask('Oldest, no votes');
  const { body: popular } = await ask('Popular');
  const { body: newest } = await ask('Newest, no votes');
  await vote(popular.id, 'a');
  await vote(popular.id, 'b');

  const list = await server.request('GET', '/api/questions');
  assert.deepEqual(list.body.map((q) => q.id), [popular.id, oldest.id, newest.id]);
  assert.equal(list.body[0].votes, 2);
});

test('the list tells a browser which questions it already voted on', async () => {
  const { body: question } = await ask('Did I vote?');
  await vote(question.id, 'voter-a');

  const mine = await server.request('GET', '/api/questions', { headers: { 'x-voter-id': 'voter-a' } });
  const other = await server.request('GET', '/api/questions', { headers: { 'x-voter-id': 'voter-b' } });
  assert.equal(mine.body[0].voted, true);
  assert.equal(other.body[0].voted, false);
});
