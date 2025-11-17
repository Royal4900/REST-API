const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// In-memory data store
let books = [
  { id: 1, title: 'The Pragmatic Programmer', author: 'Andy Hunt & Dave Thomas' },
  { id: 2, title: 'Clean Code', author: 'Robert C. Martin' }
];

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const findBookIndex = (id) => books.findIndex((book) => book.id === id);

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Books API. Use /books to interact with the collection.' });
});

// GET /books - list all books
app.get('/books', (req, res) => {
  res.json(books);
});

// GET /books/:id - fetch single book
app.get('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }

  res.json(book);
});

// POST /books - add new book
app.post('/books', (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({ error: 'title and author are required' });
  }

  const newBook = {
    id: books.length ? books[books.length - 1].id + 1 : 1,
    title,
    author
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT /books/:id - update book completely
app.put('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const { title, author } = req.body;
  const bookIndex = findBookIndex(id);

  if (bookIndex === -1) {
    return res.status(404).json({ error: 'Book not found' });
  }

  if (!title || !author) {
    return res.status(400).json({ error: 'title and author are required' });
  }

  const updatedBook = { id, title, author };
  books[bookIndex] = updatedBook;

  res.json(updatedBook);
});

// PATCH /books/:id - partial update
app.patch('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const bookIndex = findBookIndex(id);

  if (bookIndex === -1) {
    return res.status(404).json({ error: 'Book not found' });
  }

  const { title, author } = req.body;
  if (!title && !author) {
    return res.status(400).json({ error: 'Provide title or author to update' });
  }

  books[bookIndex] = {
    ...books[bookIndex],
    ...(title && { title }),
    ...(author && { author })
  };

  res.json(books[bookIndex]);
});

// DELETE /books/:id - remove book
app.delete('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const bookIndex = findBookIndex(id);

  if (bookIndex === -1) {
    return res.status(404).json({ error: 'Book not found' });
  }

  const removed = books.splice(bookIndex, 1);
  res.json({ deleted: removed[0] });
});

app.listen(PORT, () => {
  console.log(`Books API server running on http://localhost:${PORT}`);
});

