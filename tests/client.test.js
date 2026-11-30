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
