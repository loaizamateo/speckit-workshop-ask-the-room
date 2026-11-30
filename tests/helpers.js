'use strict';

const { openDb } = require('../src/db');
const { createApp } = require('../src/app');

// Starts the app on a free port with an in-memory database.
async function startTestServer(options = {}) {
  const db = openDb(':memory:');
  const app = createApp({ db, ...options });
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const base = `http://127.0.0.1:${server.address().port}`;

  async function request(method, url, { body, headers } = {}) {
    const response = await fetch(base + url, {
      method,
      headers: { 'content-type': 'application/json', ...headers },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const text = await response.text();
    let json = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch {
      // not JSON: leave json as null and let the test look at `text`
    }
    return { status: response.status, body: json, text };
  }

  return {
    db,
    base,
    request,
    close() {
      server.closeAllConnections();
      return new Promise((resolve) => server.close(resolve));
    },
  };
}

module.exports = { startTestServer };
