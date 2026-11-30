# HTTP API Contract: Ask the Room

All bodies are JSON. Errors have the shape `{ "error": "<message for the user>" }`.

## Attendee endpoints

### `GET /api/questions`

Returns visible questions (status `open` or `answered`), ordered by votes descending then oldest first.

Optional header `X-Voter-Id` makes the response include whether this browser already voted.

```json
[
  { "id": 3, "text": "…", "author": "Ana", "votes": 4, "answered": false, "voted": true, "createdAt": 1764500000000 }
]
```

### `POST /api/questions`

Body: `{ "text": "…", "author": "optional name" }`

- `201` with the created question.
- `400` if `text` is empty or whitespace only, longer than 280 characters, or `author` is longer than 40 characters.

### `POST /api/questions/:id/votes`

Required header: `X-Voter-Id`.

- `200` with `{ "votes": <new count> }`.
- `400` if the header is missing.
- `404` if the question does not exist or is hidden.
- `409` if this voter already voted on the question.

## Moderator endpoints

Required header on every call: `X-Moderator-Pin`.

- `401` if the PIN is missing or wrong.

### `GET /api/moderator/questions`

Returns all questions, including hidden ones, with a `status` field (`open`, `answered` or `hidden`).

### `PATCH /api/moderator/questions/:id`

Body: `{ "status": "open" | "answered" | "hidden" }`

- `200` with the updated question.
- `400` if `status` is not one of the three values.
- `404` if the question does not exist.

## Static pages

- `GET /` is the attendee page.
- `GET /moderator.html` is the moderator page; it asks for the PIN and sends it with each call.
