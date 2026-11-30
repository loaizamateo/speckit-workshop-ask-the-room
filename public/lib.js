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

  function renderQuestion(question) {
    return (
      '<li class="question">' +
      '<p class="question-text">' + escapeHtml(question.text) + '</p>' +
      '<p class="question-meta">' + escapeHtml(question.author) + '</p>' +
      '</li>'
    );
  }

  return { escapeHtml, renderQuestion };
});
