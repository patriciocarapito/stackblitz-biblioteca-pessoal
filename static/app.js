const API_URL = '/books';

const bookForm = document.querySelector('#book-form');
const bookIdInput = document.querySelector('#book-id');
const titleInput = document.querySelector('#title');
const authorInput = document.querySelector('#author');
const yearInput = document.querySelector('#year');
const genreInput = document.querySelector('#genre');
const booksList = document.querySelector('#books-list');
const bookCounter = document.querySelector('#book-counter');
const messageBox = document.querySelector('#message');
const submitButton = document.querySelector('#submit-button');
const cancelButton = document.querySelector('#cancel-button');
const formTitle = document.querySelector('#form-title');

let books = [];

function showMessage(text, type = 'success') {
  messageBox.textContent = text;
  messageBox.className = `message ${type}`;

  setTimeout(() => {
    messageBox.textContent = '';
    messageBox.className = 'message';
  }, 3000);
}

function clearForm() {
  bookForm.reset();
  bookIdInput.value = '';
  formTitle.textContent = 'Adicionar livro';
  submitButton.textContent = 'Guardar livro';
  cancelButton.classList.add('hidden');
}

function getBookFormData() {
  return {
    title: titleInput.value.trim(),
    author: authorInput.value.trim(),
    year: yearInput.value.trim(),
    genre: genreInput.value.trim(),
  };
}

function validateForm(bookData) {
  if (!bookData.title) {
    return 'O título é obrigatório.';
  }

  if (!bookData.author) {
    return 'O autor é obrigatório.';
  }

  if (bookData.year && !Number.isInteger(Number(bookData.year))) {
    return 'O ano deve ser um número inteiro.';
  }

  if (bookData.year && Number(bookData.year) <= 0) {
    return 'O ano deve ser superior a zero.';
  }

  return null;
}

function updateBookCounter() {
  const totalBooks = books.length;
  bookCounter.textContent =
    totalBooks === 1 ? '1 livro' : `${totalBooks} livros`;
}

function createBookCard(book) {
  const bookCard = document.createElement('article');
  bookCard.className = 'book-card';

  const bookInfo = document.createElement('div');
  bookInfo.className = 'book-info';

  const bookTitle = document.createElement('h3');
  bookTitle.className = 'book-title';
  bookTitle.textContent = book.title;

  const bookMeta = document.createElement('p');
  bookMeta.className = 'book-meta';

  const bookDetails = [
    `Autor: ${book.author}`,
    book.year ? `Ano: ${book.year}` : null,
    book.genre ? `Género: ${book.genre}` : null,
  ].filter(Boolean);

  bookMeta.textContent = bookDetails.join(' · ');

  bookInfo.append(bookTitle, bookMeta);

  const bookActions = document.createElement('div');
  bookActions.className = 'book-actions';

  const editButton = document.createElement('button');
  editButton.type = 'button';
  editButton.className = 'button secondary small';
  editButton.textContent = 'Editar';
  editButton.addEventListener('click', () => startEditBook(book));

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.className = 'button danger small';
  deleteButton.textContent = 'Excluir';
  deleteButton.addEventListener('click', () => deleteBook(book.id));

  bookActions.append(editButton, deleteButton);
  bookCard.append(bookInfo, bookActions);

  return bookCard;
}

function renderBooks() {
  booksList.innerHTML = '';

  if (books.length === 0) {
    const emptyState = document.createElement('p');
    emptyState.className = 'empty-state';
    emptyState.textContent = 'Ainda não existem livros registados.';
    booksList.appendChild(emptyState);
    updateBookCounter();
    return;
  }

  books.forEach((book) => {
    booksList.appendChild(createBookCard(book));
  });

  updateBookCounter();
}

async function loadBooks() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error('Erro ao carregar livros.');
    }

    books = await response.json();
    renderBooks();
  } catch (error) {
    showMessage(error.message, 'error');
  }
}

async function createBook(bookData) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(bookData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(
      errorData.errors?.join(' ') || errorData.message || 'Erro ao criar livro.'
    );
  }
}

async function updateBook(bookId, bookData) {
  const response = await fetch(`${API_URL}/${bookId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(bookData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(
      errorData.errors?.join(' ') ||
        errorData.message ||
        'Erro ao atualizar livro.'
    );
  }
}

async function deleteBook(bookId) {
  const confirmDelete = window.confirm(
    'Tens a certeza que queres excluir este livro?'
  );

  if (!confirmDelete) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/${bookId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Erro ao excluir livro.');
    }

    showMessage('Livro excluído com sucesso.');
    await loadBooks();
  } catch (error) {
    showMessage(error.message, 'error');
  }
}

function startEditBook(book) {
  bookIdInput.value = book.id;
  titleInput.value = book.title;
  authorInput.value = book.author;
  yearInput.value = book.year || '';
  genreInput.value = book.genre || '';

  formTitle.textContent = 'Editar livro';
  submitButton.textContent = 'Atualizar livro';
  cancelButton.classList.remove('hidden');

  titleInput.focus();
}

async function handleSubmit(event) {
  event.preventDefault();

  const bookData = getBookFormData();
  const validationError = validateForm(bookData);

  if (validationError) {
    showMessage(validationError, 'error');
    return;
  }

  try {
    const bookId = bookIdInput.value;

    if (bookId) {
      await updateBook(bookId, bookData);
      showMessage('Livro atualizado com sucesso.');
    } else {
      await createBook(bookData);
      showMessage('Livro criado com sucesso.');
    }

    clearForm();
    await loadBooks();
  } catch (error) {
    showMessage(error.message, 'error');
  }
}

bookForm.addEventListener('submit', handleSubmit);
cancelButton.addEventListener('click', clearForm);

loadBooks();
