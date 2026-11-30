# Quickstart: Ask the Room

A validation guide for the feature. It proves the main flows work end to end.

## Prerequisites

- Node.js 20 or newer.

## Setup and run

```bash
npm install
MODERATOR_PIN=1234 npm start      # prints the address, for example http://localhost:3000
```

Without `MODERATOR_PIN`, the server generates one and prints it on start-up.

## Run the tests

```bash
npm test
```

## Validation scenarios

1. **Ask and see (US1)**: Open the address in two browsers. Submit a question in the first; it appears in the second within 5 seconds without reloading. Submit with no name and confirm “Anonymous”. Submit an empty question and a question over 280 characters and confirm both are refused with a message.
2. **Vote once (US2)**: Upvote a question and confirm its count rises. Try again and confirm it does not change. Upvote a different question more times from another browser and confirm the list reorders.
3. **Moderate (US3)**: Open `/moderator.html`, enter a wrong PIN and confirm access is refused; enter the right PIN, mark one question answered and hide another, and confirm attendees see the first marked and no longer see the second. See [the API contract](contracts/http-api.md) for the calls behind each action.
4. **Restart (FR-013)**: Stop and start the app and confirm the questions and votes are still there.
5. **Privacy (FR-014)**: Inspect the database and confirm the only personal field is the optional display name.
