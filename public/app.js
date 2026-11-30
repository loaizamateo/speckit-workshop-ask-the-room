(function () {
  const { renderQuestion } = window.AskTheRoom;
  const form = document.getElementById('ask-form');
  const questionInput = document.getElementById('question');
  const authorInput = document.getElementById('author');
  const message = document.getElementById('message');
  const list = document.getElementById('list');
  let lastRendered = '';

  async function refresh() {
    try {
      const response = await fetch('/api/questions');
      const questions = await response.json();
      // Only touch the page when something changed, so screen readers are not re-announcing the list.
      const html = questions.length
        ? questions.map(renderQuestion).join('')
        : '<li class="empty">No questions yet. Be the first to ask.</li>';
      if (html !== lastRendered) {
        list.innerHTML = html;
        lastRendered = html;
      }
    } catch (error) {
      // Network hiccup: keep showing the last list and try again on the next poll.
    }
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    message.textContent = '';
    const response = await fetch('/api/questions', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ text: questionInput.value, author: authorInput.value }),
    });
    if (!response.ok) {
      const data = await response.json();
      message.textContent = data.error;
      questionInput.focus();
      return;
    }
    questionInput.value = '';
    questionInput.focus();
    refresh();
  });

  refresh();
  setInterval(refresh, 3000);
})();
