'use strict';

const path = require('node:path');
const { openDb } = require('./db');
const { createApp } = require('./app');

const port = Number(process.env.PORT) || 3000;
const dbPath = process.env.DB_PATH || path.join(__dirname, '..', 'data', 'ask-the-room.db');

const db = openDb(dbPath);
const app = createApp({ db, pin: process.env.MODERATOR_PIN });

app.listen(port, () => {
  console.log(`Ask the Room is running at http://localhost:${port}`);
  console.log(`Moderator page: http://localhost:${port}/moderator.html  (PIN: ${app.locals.moderatorPin})`);
});
