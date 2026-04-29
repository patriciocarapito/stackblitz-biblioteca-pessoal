import express from 'express';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
import { fileURLToPath } from 'url';
import { dirname, join, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const port = 3000;

const dbFile = join(__dirname, 'db.json');
const adapter = new JSONFile(dbFile);
const db = new Low(adapter, { books: [] });

await db.read();
db.data ||= { books: [] };
db.data.books ||= [];
await db.write();

app.use(express.json());
app.use(express.static('static'));

function generateBookId() {
  return crypto.randomUUID();
}

function isValidYear(year) {
  if (year === undefined || year === null || year === '') {
    return true;
  }

  const numericYear = Number(year);
  return Number.isInteger(numericYear) && numericYear > 0;
}

function normalizeBookPayload(payload = {}) {
  return {
    title: payload.title?.trim(),
    author: payload.author?.trim(),
    year:
      payload.year === '' || payload.year === undefined
        ? null
        : Number(payload.year),
    genre: payload.genre?.trim() || '',
  };
}

function validateBookPayload(book) {
  const errors = [];

  if (!book.title) {
    errors.push('O título é obrigatório.');
  }

  if (!book.author) {
    errors.push('O autor é obrigatório.');
  }

  if (!isValidYear(book.year)) {
    errors.push('O ano deve ser um número inteiro positivo.');
  }

  return errors;
}

app.get('/', (request, response) => {
  response.sendFile(resolve(__dirname, 'pages/index.html'));
});

app.get('/books', async (request, response) => {
  await db.read();

  response.json(db.data.books);
});

app.post('/books', async (request, response) => {
  const bookPayload = normalizeBookPayload(request.body);
  const validationErrors = validateBookPayload(bookPayload);

  if (validationErrors.length > 0) {
    return response.status(400).json({
      message: 'Dados inválidos.',
      errors: validationErrors,
    });
  }

  const newBook = {
    id: generateBookId(),
    title: bookPayload.title,
    author: bookPayload.author,
    year: bookPayload.year,
    genre: bookPayload.genre,
    createdAt: new Date().toISOString(),
  };

  await db.read();
  db.data.books.push(newBook);
  await db.write();

  response.status(201).json(newBook);
});

app.put('/books/:id', async (request, response) => {
  const { id } = request.params;
  const bookPayload = normalizeBookPayload(request.body);
  const validationErrors = validateBookPayload(bookPayload);

  if (validationErrors.length > 0) {
    return response.status(400).json({
      message: 'Dados inválidos.',
      errors: validationErrors,
    });
  }

  await db.read();

  const bookIndex = db.data.books.findIndex((book) => book.id === id);

  if (bookIndex === -1) {
    return response.status(404).json({
      message: 'Livro não encontrado.',
    });
  }

  const existingBook = db.data.books[bookIndex];

  const updatedBook = {
    ...existingBook,
    title: bookPayload.title,
    author: bookPayload.author,
    year: bookPayload.year,
    genre: bookPayload.genre,
  };

  db.data.books[bookIndex] = updatedBook;
  await db.write();

  response.json(updatedBook);
});

app.delete('/books/:id', async (request, response) => {
  const { id } = request.params;

  await db.read();

  const bookExists = db.data.books.some((book) => book.id === id);

  if (!bookExists) {
    return response.status(404).json({
      message: 'Livro não encontrado.',
    });
  }

  db.data.books = db.data.books.filter((book) => book.id !== id);
  await db.write();

  response.status(204).send();
});

app.listen(port, () => {
  console.log(`Biblioteca Pessoal running at http://localhost:${port}`);
});
