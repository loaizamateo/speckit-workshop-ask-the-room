'use strict';

const express = require('express');
const { validateQuestion } = require('../validation');

// Votes are counted in SQL so the list stays correct however many attendees vote.
const SELECT_QUESTIONS = `
  SELECT q.*,
         (SELECT COUNT(*) FROM votes v WHERE v.question_id = q.id) AS votes,
         EXISTS (SELECT 1 FROM votes v WHERE v.question_id = q.id AND v.voter_id = @voter) AS voted
  FROM questions q`;

function toQuestion(row) {
  return {
    id: row.id,
    text: row.text,
    author: row.author || 'Anonymous',
    createdAt: row.created_at,
    votes: row.votes,
    voted: Boolean(row.voted),
    answered: row.status === 'answered',
  };
}

function findQuestion(db, id, voter = '') {
  return db.prepare(`${SELECT_QUESTIONS} WHERE q.id = @id`).get({ id, voter });
}

function questionsRouter(db) {
  const router = express.Router();

  router.get('/', (req, res) => {
    const voter = req.get('x-voter-id') || '';
    const rows = db
      .prepare(`${SELECT_QUESTIONS} WHERE q.status != 'hidden' ORDER BY votes DESC, q.created_at ASC, q.id ASC`)
      .all({ voter });
    res.json(rows.map(toQuestion));
  });

  router.post('/', (req, res) => {
    const result = validateQuestion(req.body);
    if (result.error) return res.status(400).json({ error: result.error });

    const { text, author } = result.value;
    const info = db
      .prepare('INSERT INTO questions (text, author, created_at) VALUES (?, ?, ?)')
      .run(text, author, Date.now());
    res.status(201).json(toQuestion(findQuestion(db, info.lastInsertRowid)));
  });

  router.post('/:id/votes', (req, res) => {
    const voter = (req.get('x-voter-id') || '').trim();
    if (!voter || voter.length > 100) {
      return res.status(400).json({ error: 'A voter id is required.' });
    }
    const question = findQuestion(db, Number(req.params.id), voter);
    if (!question || question.status === 'hidden') {
      return res.status(404).json({ error: 'Question not found.' });
    }
    // The primary key (question_id, voter_id) is what makes "one vote each" safe under load.
    const inserted = db
      .prepare('INSERT OR IGNORE INTO votes (question_id, voter_id) VALUES (?, ?)')
      .run(question.id, voter);
    if (inserted.changes === 0) {
      return res.status(409).json({ error: 'You already voted on this question.' });
    }
    res.json(toQuestion(findQuestion(db, question.id, voter)));
  });

  return router;
}

module.exports = { questionsRouter, toQuestion, findQuestion, SELECT_QUESTIONS };
