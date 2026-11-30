'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { renderQuestion } = require('../public/lib.js');

test('rendering a question escapes HTML in the text and the display name', () => {
  const html = renderQuestion({
    id: 1,
    text: '<img src=x onerror=alert(1)>',
    author: '<b>Mallory</b>',
  });
  assert.ok(!html.includes('<img'), 'text must not become an element');
  assert.ok(!html.includes('<b>'), 'name must not become an element');
  assert.ok(html.includes('&lt;img src=x onerror=alert(1)&gt;'));
  assert.ok(html.includes('&lt;b&gt;Mallory&lt;/b&gt;'));
});

const { getVoterId } = require('../public/lib.js');

function fakeStorage() {
  const data = new Map();
  return { getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => data.set(k, v) };
}

test('getVoterId creates an id once and reuses it afterwards', () => {
  const storage = fakeStorage();
  const first = getVoterId(storage);
  const second = getVoterId(storage);
  assert.ok(first.length >= 16);
  assert.equal(second, first);
});

test('different browsers (different storage) get different ids', () => {
  assert.notEqual(getVoterId(fakeStorage()), getVoterId(fakeStorage()));
});

test('rendering shows the vote count, the voted state and the answered label', () => {
  const open = renderQuestion({ id: 7, text: 'Q', author: 'A', votes: 3, voted: false, answered: false });
  assert.ok(open.includes('data-id="7"'));
  assert.ok(open.includes('3 votes'));
  assert.ok(!open.includes('Answered'));

  const done = renderQuestion({ id: 8, text: 'Q', author: 'A', votes: 1, voted: true, answered: true });
  assert.ok(done.includes('aria-disabled="true"'));
  assert.ok(done.includes('Answered'));
});
