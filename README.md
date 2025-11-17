# Books REST API

Simple Express server that exposes CRUD endpoints to manage an in-memory list of books. Built as part of the Task 3 assignment to practice REST, Express routing, and JSON handling.

## Requirements

- Node.js 18+ and npm

## Setup

```bash
npm install
npm run dev # or npm start
```

Server defaults to `http://localhost:3000`.

## Endpoints

- `GET /books` – list all books
- `GET /books/:id` – retrieve a single book
- `POST /books` – add a book (`title`, `author`)
- `PUT /books/:id` – replace a book (`title`, `author`)
- `PATCH /books/:id` – partial update
- `DELETE /books/:id` – delete a book

Use Postman or curl to test; data is stored in memory and resets on restart.

