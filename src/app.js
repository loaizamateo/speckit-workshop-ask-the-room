'use strict';

const path = require('node:path');
const express = require('express');
const { questionsRouter } = require('./routes/questions');

// Builds the Express app. The database is passed in so tests can use an in-memory one.
function createApp({ db }) {
  const app = express();

  app.use(express.json({ limit: '10kb' }));
  app.use('/api/questions', questionsRouter(db));
  app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }));
  app.use(express.static(path.join(__dirname, '..', 'public')));

  // Last resort: never leak internals to the browser.
  app.use((err, req, res, next) => {
    if (err.status && err.status < 500) {
      return res.status(400).json({ error: 'The request could not be read.' });
    }
    console.error(err);
    res.status(500).json({ error: 'Something went wrong.' });
  });

  return app;
}

module.exports = { createApp };
