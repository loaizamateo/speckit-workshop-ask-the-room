'use strict';

const crypto = require('node:crypto');
const express = require('express');
const { toQuestion, findQuestion, SELECT_QUESTIONS } = require('./questions');

const STATUSES = ['open', 'answered', 'hidden'];

function samePin(given, expected) {
  const a = Buffer.from(String(given || ''));
  const b = Buffer.from(String(expected));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function moderatorRouter(db, pin) {
  const router = express.Router();

  router.use((req, res, next) => {
    if (!samePin(req.get('x-moderator-pin'), pin)) {
      return res.status(401).json({ error: 'Moderator PIN required.' });
    }
    next();
  });

  router.get('/questions', (req, res) => {
    const rows = db
      .prepare(`${SELECT_QUESTIONS} ORDER BY votes DESC, q.created_at ASC, q.id ASC`)
      .all({ voter: '' });
    res.json(rows.map((row) => ({ ...toQuestion(row), status: row.status })));
  });

  router.patch('/questions/:id', (req, res) => {
    const status = req.body && req.body.status;
    if (!STATUSES.includes(status)) {
      return res.status(400).json({ error: `Status must be one of: ${STATUSES.join(', ')}.` });
    }
    const id = Number(req.params.id);
    if (!findQuestion(db, id)) return res.status(404).json({ error: 'Question not found.' });
    db.prepare('UPDATE questions SET status = ? WHERE id = ?').run(status, id);
    res.json({ ...toQuestion(findQuestion(db, id)), status });
  });

  return router;
}

module.exports = { moderatorRouter };
