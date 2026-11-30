// Small pure helpers shared by the pages. The same file is loaded by the browser
// (as window.AskTheRoom) and by the Node tests (through require).
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.AskTheRoom = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  // Question text comes from other attendees, so it must never be inserted as HTML.
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // getRandomValues also works on http:// LAN addresses, where randomUUID does not.
  function randomId() {
    const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16));
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }

  // A random id kept in this browser only. It stops double votes without asking who anyone is.
  function getVoterId(storage) {
    let id = storage.getItem('voterId');
    if (!id) {
      id = randomId();
      storage.setItem('voterId', id);
    }
    return id;
  }

  function renderQuestion(question) {
    const votes = question.votes === 1 ? '1 vote' : question.votes + ' votes';
    const label = question.voted ? 'Voted' : 'Upvote';
    return (
      '<li class="question' + (question.answered ? ' is-answered' : '') + '">' +
      '<button type="button" class="vote" data-id="' + question.id + '"' +
      (question.voted ? ' aria-disabled="true"' : '') +
      ' aria-label="' + label + ': ' + escapeHtml(question.text) + '">' +
      '<span aria-hidden="true">\u25B2</span> ' + votes + '</button>' +
      '<div class="question-body">' +
      '<p class="question-text">' + escapeHtml(question.text) + '</p>' +
      '<p class="question-meta">' + escapeHtml(question.author) +
      (question.answered ? ' \u00B7 <strong class="answered-label">Answered</strong>' : '') + '</p>' +
      '</div></li>'
    );
  }

  return { escapeHtml, renderQuestion, getVoterId };
});
