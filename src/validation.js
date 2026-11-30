'use strict';

const MAX_TEXT = 280;
const MAX_AUTHOR = 40;

// Counts characters the way a person does, so an emoji counts as one.
const length = (value) => Array.from(value).length;

// Returns { value: { text, author } } or { error: 'message for the attendee' }.
function validateQuestion(body) {
  const text = typeof body?.text === 'string' ? body.text.trim() : '';
  const author = typeof body?.author === 'string' ? body.author.trim() : '';

  if (!text) return { error: 'Please write a question before sending it.' };
  if (length(text) > MAX_TEXT) return { error: `Questions can be at most ${MAX_TEXT} characters.` };
  if (length(author) > MAX_AUTHOR) return { error: `Names can be at most ${MAX_AUTHOR} characters.` };

  return { value: { text, author } };
}

module.exports = { validateQuestion, MAX_TEXT, MAX_AUTHOR };
