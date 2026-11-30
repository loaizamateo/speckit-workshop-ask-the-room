(function () {
  const { escapeHtml } = window.AskTheRoom;
  const pinForm = document.getElementById('pin-form');
  const pinInput = document.getElementById('pin');
  const message = document.getElementById('pin-message');
  const board = document.getElementById('board');
  const list = document.getElementById('list');
  let pin = '';
  let lastRendered = '';

  const headers = () => ({ 'x-moderator-pin': pin, 'content-type': 'application/json' });

  function renderRow(q) {
    const hidden = q.status === 'hidden';
    const answered = q.status === 'answered';
    const action = (status, label) =>
      '<button type="button" data-id="' + q.id + '" data-status="' + status + '">' + label + '</button>';
    return (
      '<li class="question mod-question' + (hidden ? ' is-hidden-question' : '') + '">' +
      '<div class="question-body">' +
      '<p class="question-text">' + escapeHtml(q.text) + '</p>' +
      '<p class="question-meta">' + escapeHtml(q.author) + ' · ' + q.votes + ' votes · ' + q.status + '</p>' +
      '<div class="moderator-actions">' +
      (answered ? action('open', 'Reopen') : action('answered', 'Mark answered')) +
      (hidden ? action('open', 'Show again') : action('hidden', 'Hide')) +
      '</div></div></li>'
    );
  }

  async function refresh() {
    const response = await fetch('/api/moderator/questions', { headers: headers() });
    if (response.status === 401) {
      board.hidden = true;
      message.textContent = 'That PIN is not correct.';
      pinInput.focus();
      return false;
    }
    const questions = await response.json();
    const html = questions.length ? questions.map(renderRow).join('') : '<li class="empty">No questions yet.</li>';
    if (html !== lastRendered) {
      list.innerHTML = html;
      lastRendered = html;
    }
    return true;
  }

  pinForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    message.textContent = '';
    pin = pinInput.value.trim();
    if (await refresh()) {
      pinForm.hidden = true;
      board.hidden = false;
      setInterval(refresh, 3000);
    }
  });

  list.addEventListener('click', async (event) => {
    const button = event.target.closest('button[data-status]');
    if (!button) return;
    await fetch('/api/moderator/questions/' + button.dataset.id, {
      method: 'PATCH',
      headers: headers(),
      body: JSON.stringify({ status: button.dataset.status }),
    });
    refresh();
  });
})();
