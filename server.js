const express = require('express');
const path = require('path');
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// In-memory array to store books
let books = [
  { id: 1, title: 'To Kill a Mockingbird', author: 'Harper Lee' },
  { id: 2, title: '1984', author: 'George Orwell' },
  { id: 3, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' }
];

// Counter for generating unique IDs
let nextId = 4;

// GET /books - Return all books
app.get('/books', (req, res) => {
  res.status(200).json({
    success: true,
    data: books,
    count: books.length
  });
});

// GET /books/:id - Return a specific book by ID
app.get('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);

  if (!book) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${bookId} not found`
    });
  }

  res.status(200).json({
    success: true,
    data: book
  });
});

// POST /books - Add a new book
app.post('/books', (req, res) => {
  const { title, author } = req.body;

  // Validation
  if (!title || !author) {
    return res.status(400).json({
      success: false,
      message: 'Title and author are required fields'
    });
  }

  // Create new book
  const newBook = {
    id: nextId++,
    title,
    author
  };

  books.push(newBook);

  res.status(201).json({
    success: true,
    message: 'Book added successfully',
    data: newBook
  });
});

// PUT /books/:id - Update a book by ID
app.put('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);

  if (!book) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${bookId} not found`
    });
  }

  const { title, author } = req.body;

  // Validation
  if (!title && !author) {
    return res.status(400).json({
      success: false,
      message: 'At least one field (title or author) is required to update'
    });
  }

  // Update fields if provided
  if (title) book.title = title;
  if (author) book.author = author;

  res.status(200).json({
    success: true,
    message: 'Book updated successfully',
    data: book
  });
});

// DELETE /books/:id - Remove a book by ID
app.delete('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${bookId} not found`
    });
  }

  const deletedBook = books.splice(bookIndex, 1);

  res.status(200).json({
    success: true,
    message: 'Book deleted successfully',
    data: deletedBook[0]
  });
});

// ===== API ROUTES FOR FRONTEND (/api/books) =====
// These are the same endpoints but with /api prefix for the frontend UI

// GET /api/books - Return all books
app.get('/api/books', (req, res) => {
  res.status(200).json({
    success: true,
    data: books,
    count: books.length
  });
});

// GET /api/books/:id - Return a specific book by ID
app.get('/api/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);

  if (!book) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${bookId} not found`
    });
  }

  res.status(200).json({
    success: true,
    data: book
  });
});

// POST /api/books - Add a new book
app.post('/api/books', (req, res) => {
  const { title, author } = req.body;

  // Validation
  if (!title || !author) {
    return res.status(400).json({
      success: false,
      message: 'Title and author are required fields'
    });
  }

  // Create new book
  const newBook = {
    id: nextId++,
    title,
    author
  };

  books.push(newBook);

  res.status(201).json({
    success: true,
    message: 'Book added successfully',
    data: newBook
  });
});

// PUT /api/books/:id - Update a book by ID
app.put('/api/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);

  if (!book) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${bookId} not found`
    });
  }

  const { title, author } = req.body;

  // Validation
  if (!title && !author) {
    return res.status(400).json({
      success: false,
      message: 'At least one field (title or author) is required to update'
    });
  }

  // Update fields if provided
  if (title) book.title = title;
  if (author) book.author = author;

  res.status(200).json({
    success: true,
    message: 'Book updated successfully',
    data: book
  });
});

// DELETE /api/books/:id - Remove a book by ID
app.delete('/api/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${bookId} not found`
    });
  }

  const deletedBook = books.splice(bookIndex, 1);

  res.status(200).json({
    success: true,
    message: 'Book deleted successfully',
    data: deletedBook[0]
  });
});

// Serve index.html for root path
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling middleware for wrong routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`\n${'='.repeat(50)}`);
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`${'='.repeat(50)}\n`);
  console.log('📍 WEB UI available at: http://localhost:3000/');
  console.log('\n📡 API Endpoints (for Postman):');
  console.log('  GET    /books       - Get all books');
  console.log('  GET    /books/:id   - Get a specific book');
  console.log('  POST   /books       - Add a new book');
  console.log('  PUT    /books/:id   - Update a book');
  console.log('  DELETE /books/:id   - Delete a book');
  console.log('\n🎯 Frontend Endpoints (for UI):');
  console.log('  GET    /api/books       - Get all books');
  console.log('  GET    /api/books/:id   - Get a specific book');
  console.log('  POST   /api/books       - Add a new book');
  console.log('  PUT    /api/books/:id   - Update a book');
  console.log('  DELETE /api/books/:id   - Delete a book');
  console.log(`${'='.repeat(50)}\n`);
});

module.exports = app;
