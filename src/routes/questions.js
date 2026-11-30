'use strict';

const express = require('express');
const { validateQuestion } = require('../validation');

function toQuestion(row) {
  return {
    id: row.id,
    text: row.text,
    author: row.author || 'Anonymous',
    createdAt: row.created_at,
  };
}

function questionsRouter(db) {
  const router = express.Router();

  router.get('/', (req, res) => {
    const rows = db.prepare('SELECT * FROM questions ORDER BY created_at ASC, id ASC').all();
    res.json(rows.map(toQuestion));
  });

  router.post('/', (req, res) => {
    const result = validateQuestion(req.body);
    if (result.error) return res.status(400).json({ error: result.error });

    const { text, author } = result.value;
    const info = db
      .prepare('INSERT INTO questions (text, author, created_at) VALUES (?, ?, ?)')
      .run(text, author, Date.now());
    const row = db.prepare('SELECT * FROM questions WHERE id = ?').get(info.lastInsertRowid);
    res.status(201).json(toQuestion(row));
  });

  return router;
}

module.exports = { questionsRouter };
