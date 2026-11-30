'use strict';

const fs = require('node:fs');
const path = require('node:path');
const Database = require('better-sqlite3');

// Opens (and creates, if needed) the SQLite database. Pass ':memory:' in tests.
function openDb(file = ':memory:') {
  if (file !== ':memory:') {
    fs.mkdirSync(path.dirname(file), { recursive: true });
  }
  const db = new Database(file);
  db.pragma('foreign_keys = ON');
  db.exec(`
    CREATE TABLE IF NOT EXISTS questions (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      text       TEXT    NOT NULL,
      author     TEXT    NOT NULL DEFAULT '',
      status     TEXT    NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'answered', 'hidden')),
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS votes (
      question_id INTEGER NOT NULL REFERENCES questions(id),
      voter_id    TEXT    NOT NULL,
      PRIMARY KEY (question_id, voter_id)
    );
  `);
  return db;
}

module.exports = { openDb };
