'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { openDb } = require('../src/db');

test('questions and votes survive reopening the database file (FR-013)', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ask-the-room-'));
  const file = path.join(dir, 'room.db');

  const first = openDb(file);
  first.prepare('INSERT INTO questions (text, author, created_at) VALUES (?, ?, ?)').run('Will this survive?', 'Ana', 1);
  first.prepare('INSERT INTO votes (question_id, voter_id) VALUES (?, ?)').run(1, 'voter-1');
  first.close();

  const second = openDb(file);
  const question = second.prepare('SELECT text, author FROM questions').get();
  const votes = second.prepare('SELECT COUNT(*) AS n FROM votes').get().n;
  second.close();
  fs.rmSync(dir, { recursive: true, force: true });

  assert.deepEqual({ ...question }, { text: 'Will this survive?', author: 'Ana' });
  assert.equal(votes, 1);
});
