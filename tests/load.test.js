'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { startTestServer } = require('./helpers');

test('100 attendees can ask, vote and read at the same time (SC-003)', async () => {
  const server = await startTestServer();
  try {
    const shared = (await server.request('POST', '/api/questions', { body: { text: 'Everyone votes for this' } })).body;
    const started = Date.now();

    const attendees = Array.from({ length: 100 }, async (_, i) => {
      const own = await server.request('POST', '/api/questions', { body: { text: `Question from attendee ${i}`, author: `A${i}` } });
      const vote = await server.request('POST', `/api/questions/${shared.id}/votes`, { headers: { 'x-voter-id': `voter-${i}` } });
      const list = await server.request('GET', '/api/questions');
      return [own.status, vote.status, list.status];
    });
    const results = await Promise.all(attendees);
    const elapsed = Date.now() - started;

    assert.ok(results.every(([a, b, c]) => a === 201 && b === 200 && c === 200), 'every request succeeds');
    const final = await server.request('GET', '/api/questions');
    assert.equal(final.body.length, 101);
    assert.equal(final.body[0].votes, 100);
    assert.ok(elapsed < 5000, `took ${elapsed} ms`);
  } finally {
    await server.close();
  }
});
