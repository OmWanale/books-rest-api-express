# Books REST API

A simple REST API for managing a list of books using Node.js and Express. This project includes both a **backend API** and a **web-based UI** for managing books with full CRUD operations on in-memory data storage.

## Features

- **Web UI** - Beautiful, responsive interface for managing books
- **REST API** - Full CRUD operations via HTTP endpoints
- **Postman Compatible** - Test endpoints using Postman collection
- **Search & Filter** - Find books by title or author
- **Add, Edit, Delete** - Manage your book collection
- **Error Handling** - Proper validation and error messages
- **JSON Support** - Standard JSON request/response format

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework for Node.js
- **HTML5/CSS3/JavaScript** - Frontend UI
- **JSON** - Data format for request/response

## Installation

1. Clone the repository
   ```bash
   git clone <repository-url>
   cd <repository-name>
   ```

2. Install dependencies
   ```bash
   npm install
   ```

## Running the Server

Start the server with:
```bash
npm start
```

The server will run on `http://localhost:3000`

You'll see output like:
```
==================================================
Server running on http://localhost:3000
==================================================

📍 WEB UI available at: http://localhost:3000/

📡 API Endpoints (for Postman):
  GET    /books       - Get all books
  GET    /books/:id   - Get a specific book
  POST   /books       - Add a new book
  PUT    /books/:id   - Update a book
  DELETE /books/:id   - Delete a book

🎯 Frontend Endpoints (for UI):
  GET    /api/books       - Get all books
  GET    /api/books/:id   - Get a specific book
  POST    /api/books       - Add a new book
  PUT    /api/books/:id   - Update a book
  DELETE /api/books/:id   - Delete a book
==================================================
```

## Using the Web UI

### Access the Interface
1. Start the server with `npm start`
2. Open your browser and go to `http://localhost:3000`
3. The web UI will load with the following features:

### Features

- **📚 View Books** - See all books in your collection
- **➕ Add Books** - Add new books with title and author
- **✏️ Edit Books** - Update existing book information
- **🗑️ Delete Books** - Remove books from collection
- **🔍 Search** - Find books by title or author name
- **📊 Statistics** - View total number of books

### Example Usage

1. **Add a Book**
   - Enter book title: "The Hobbit"
   - Enter author: "J.R.R. Tolkien"
   - Click "Add Book"

2. **Edit a Book**
   - Click the "Edit" button on any book
   - Update the title or author
   - Click "Update Book"

3. **Delete a Book**
   - Click the "Delete" button on any book
   - Confirm the deletion

4. **Search Books**
   - Type in the search box to filter by title or author
   - Results update in real-time

## API Endpoints

### Using Postman

#### 1. GET /books
**Description:** Get all books

**Request:**
```
GET http://localhost:3000/books
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    { "id": 1, "title": "To Kill a Mockingbird", "author": "Harper Lee" },
    { "id": 2, "title": "1984", "author": "George Orwell" },
    { "id": 3, "title": "The Great Gatsby", "author": "F. Scott Fitzgerald" }
  ],
  "count": 3
}
```

#### 2. GET /books/:id
**Description:** Get a specific book by ID

**Request:**
```
GET http://localhost:3000/books/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": { "id": 1, "title": "To Kill a Mockingbird", "author": "Harper Lee" }
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Book with ID 999 not found"
}
```

#### 3. POST /books
**Description:** Add a new book

**Request:**
```
POST http://localhost:3000/books
Content-Type: application/json

{
  "title": "The Catcher in the Rye",
  "author": "J.D. Salinger"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Book added successfully",
  "data": { "id": 4, "title": "The Catcher in the Rye", "author": "J.D. Salinger" }
}
```

**Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Title and author are required fields"
}
```

#### 4. PUT /books/:id
**Description:** Update a book by ID

**Request:**
```
PUT http://localhost:3000/books/1
Content-Type: application/json

{
  "title": "To Kill a Mockingbird (Updated)",
  "author": "Harper Lee"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Book updated successfully",
  "data": { "id": 1, "title": "To Kill a Mockingbird (Updated)", "author": "Harper Lee" }
}
```

#### 5. DELETE /books/:id
**Description:** Delete a book by ID

**Request:**
```
DELETE http://localhost:3000/books/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Book deleted successfully",
  "data": { "id": 1, "title": "To Kill a Mockingbird", "author": "Harper Lee" }
}
```

## Testing with Postman

1. Download and install [Postman](https://www.postman.com/downloads/)

2. Import the collection:
   - Open Postman
   - Click "Import"
   - Select `Books_API_Postman_Collection.json`
   - All endpoints will be pre-configured

3. **Testing GET /books:**
   - Method: GET
   - URL: `http://localhost:3000/books`
   - Click Send

4. **Testing POST /books:**
   - Method: POST
   - URL: `http://localhost:3000/books`
   - Headers: `Content-Type: application/json`
   - Body (raw JSON):
     ```json
     {
       "title": "New Book Title",
       "author": "Author Name"
     }
     ```
   - Click Send

5. **Testing GET /books/:id:**
   - Method: GET
   - URL: `http://localhost:3000/books/1`
   - Click Send

6. **Testing PUT /books/:id:**
   - Method: PUT
   - URL: `http://localhost:3000/books/1`
   - Headers: `Content-Type: application/json`
   - Body (raw JSON):
     ```json
     {
       "title": "Updated Title",
       "author": "Updated Author"
     }
     ```
   - Click Send

7. **Testing DELETE /books/:id:**
   - Method: DELETE
   - URL: `http://localhost:3000/books/1`
   - Click Send

## Key Concepts Covered

- **REST API** - Representational State Transfer
- **Express.js** - Node.js web application framework
- **HTTP Methods** - GET, POST, PUT, DELETE
- **JSON** - Data interchange format
- **Middleware** - `express.json()` for parsing request bodies
- **CRUD Operations** - Create, Read, Update, Delete
- **Static Files** - Serving HTML/CSS/JS from Express
- **HTTP Status Codes**:
  - 200 OK - Successful request
  - 201 Created - Resource created
  - 400 Bad Request - Invalid request
  - 404 Not Found - Resource not found
- **Request/Response Objects** - Communication between client and server
- **Frontend-Backend Integration** - JavaScript fetch API to communicate with backend

## Project Structure

```
books-api/
├── server.js                          # Express server with API routes
├── package.json                       # Project metadata and dependencies
├── .gitignore                        # Git ignore file
├── README.md                         # This file
├── TESTING_GUIDE.md                  # Testing instructions
├── Books_API_Postman_Collection.json # Postman collection
└── public/
    └── index.html                    # Web UI frontend
```

## Interview Questions & Answers

### 1. What is REST?
REST (Representational State Transfer) is an architectural style for designing networked applications. It uses standard HTTP methods and is stateless, making it scalable and simple.

### 2. What are HTTP methods and their use?
- **GET** - Retrieve data (safe, idempotent)
- **POST** - Create new data
- **PUT** - Update entire resource (idempotent)
- **DELETE** - Remove data (idempotent)
- **PATCH** - Partial update

### 3. How do you handle routes in Express?
Using methods like `app.get()`, `app.post()`, `app.put()`, `app.delete()` with paths and callback functions that receive request and response objects.

### 4. What is middleware in Express?
Middleware are functions that have access to request and response objects. They can modify requests, send responses, or pass control to the next middleware. Examples: `express.json()`, `express.static()`.

### 5. How do you parse JSON in Express?
Using `app.use(express.json())` middleware, which automatically parses incoming JSON request bodies.

### 6. What status codes do you use for CRUD?
- **200 OK** - Successful retrieval or update
- **201 Created** - Successful creation
- **400 Bad Request** - Validation error
- **404 Not Found** - Resource doesn't exist
- **500 Server Error** - Server-side error

### 7. How would you handle errors in Express?
Using if-else statements to check conditions, returning appropriate error responses with proper status codes and messages.

### 8. What is CORS?
CORS (Cross-Origin Resource Sharing) is a mechanism that allows restricted resources on a web server to be requested from other domains.

### 9. Explain request and response objects in Express.
- **Request** - Contains information about HTTP request (parameters, body, headers, method)
- **Response** - Used to send back data to the client with status codes and headers

### 10. How do you test API endpoints?
Using tools like Postman, cURL, or writing automated tests with frameworks like Jest or Mocha. You can also use browser developer tools to test endpoints from frontend code.

## License

ISC

## Author

Created as part of the Web Development Internship Task 3

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework for Node.js
- **JSON** - Data format for request/response

## Installation

1. Clone the repository
   ```bash
   git clone <repository-url>
   cd <repository-name>
   ```

2. Install dependencies
   ```bash
   npm install
   ```

## Running the Server

Start the server with:
```bash
npm start
```

The server will run on `http://localhost:3000`

You'll see output like:
```
Server running on http://localhost:3000
Available endpoints:
  GET    /books       - Get all books
  GET    /books/:id   - Get a specific book
  POST   /books       - Add a new book
  PUT    /books/:id   - Update a book
  DELETE /books/:id   - Delete a book
```

## API Endpoints

### 1. GET /books
**Description:** Get all books

**Request:**
```
GET http://localhost:3000/books
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    { "id": 1, "title": "To Kill a Mockingbird", "author": "Harper Lee" },
    { "id": 2, "title": "1984", "author": "George Orwell" },
    { "id": 3, "title": "The Great Gatsby", "author": "F. Scott Fitzgerald" }
  ],
  "count": 3
}
```

### 2. GET /books/:id
**Description:** Get a specific book by ID

**Request:**
```
GET http://localhost:3000/books/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": { "id": 1, "title": "To Kill a Mockingbird", "author": "Harper Lee" }
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Book with ID 999 not found"
}
```

### 3. POST /books
**Description:** Add a new book

**Request:**
```
POST http://localhost:3000/books
Content-Type: application/json

{
  "title": "The Catcher in the Rye",
  "author": "J.D. Salinger"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Book added successfully",
  "data": { "id": 4, "title": "The Catcher in the Rye", "author": "J.D. Salinger" }
}
```

**Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Title and author are required fields"
}
```

### 4. PUT /books/:id
**Description:** Update a book by ID

**Request:**
```
PUT http://localhost:3000/books/1
Content-Type: application/json

{
  "title": "To Kill a Mockingbird (Updated)",
  "author": "Harper Lee"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Book updated successfully",
  "data": { "id": 1, "title": "To Kill a Mockingbird (Updated)", "author": "Harper Lee" }
}
```

### 5. DELETE /books/:id
**Description:** Delete a book by ID

**Request:**
```
DELETE http://localhost:3000/books/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Book deleted successfully",
  "data": { "id": 1, "title": "To Kill a Mockingbird", "author": "Harper Lee" }
}
```

## Testing with Postman

1. Download and install [Postman](https://www.postman.com/downloads/)

2. **Testing GET /books:**
   - Method: GET
   - URL: `http://localhost:3000/books`
   - Click Send

3. **Testing POST /books:**
   - Method: POST
   - URL: `http://localhost:3000/books`
   - Headers: `Content-Type: application/json`
   - Body (raw JSON):
     ```json
     {
       "title": "New Book Title",
       "author": "Author Name"
     }
     ```
   - Click Send

4. **Testing GET /books/:id:**
   - Method: GET
   - URL: `http://localhost:3000/books/1`
   - Click Send

5. **Testing PUT /books/:id:**
   - Method: PUT
   - URL: `http://localhost:3000/books/1`
   - Headers: `Content-Type: application/json`
   - Body (raw JSON):
     ```json
     {
       "title": "Updated Title",
       "author": "Updated Author"
     }
     ```
   - Click Send

6. **Testing DELETE /books/:id:**
   - Method: DELETE
   - URL: `http://localhost:3000/books/1`
   - Click Send

## Key Concepts Covered

- **REST API** - Representational State Transfer
- **Express.js** - Node.js web application framework
- **HTTP Methods** - GET, POST, PUT, DELETE
- **JSON** - Data interchange format
- **Middleware** - `express.json()` for parsing request bodies
- **CRUD Operations** - Create, Read, Update, Delete
- **HTTP Status Codes**:
  - 200 OK - Successful request
  - 201 Created - Resource created
  - 400 Bad Request - Invalid request
  - 404 Not Found - Resource not found
- **Request/Response Objects** - Communication between client and server

## Project Structure

```
books-api/
├── server.js          # Main Express server
├── package.json       # Project metadata and dependencies
├── .gitignore        # Git ignore file
└── README.md         # This file
```

## Interview Questions & Answers

### 1. What is REST?
REST (Representational State Transfer) is an architectural style for designing networked applications. It uses standard HTTP methods and is stateless, making it scalable and simple.

### 2. What are HTTP methods and their use?
- **GET** - Retrieve data (safe, idempotent)
- **POST** - Create new data
- **PUT** - Update entire resource (idempotent)
- **DELETE** - Remove data (idempotent)
- **PATCH** - Partial update

### 3. How do you handle routes in Express?
Using methods like `app.get()`, `app.post()`, `app.put()`, `app.delete()` with paths and callback functions that receive request and response objects.

### 4. What is middleware in Express?
Middleware are functions that have access to request and response objects. They can modify requests, send responses, or pass control to the next middleware.

### 5. How do you parse JSON in Express?
Using `app.use(express.json())` middleware, which automatically parses incoming JSON request bodies.

### 6. What status codes do you use for CRUD?
- **200 OK** - Successful retrieval or update
- **201 Created** - Successful creation
- **400 Bad Request** - Validation error
- **404 Not Found** - Resource doesn't exist
- **500 Server Error** - Server-side error

### 7. How would you handle errors in Express?
Using if-else statements to check conditions, returning appropriate error responses with proper status codes.

### 8. What is CORS?
CORS (Cross-Origin Resource Sharing) is a mechanism that allows restricted resources on a web server to be requested from other domains.

### 9. Explain request and response objects in Express.
- **Request** - Contains information about HTTP request (parameters, body, headers)
- **Response** - Used to send back data to the client

### 10. How do you test API endpoints?
Using tools like Postman, cURL, or writing automated tests with frameworks like Jest or Mocha.

## License

ISC

## Author

Created as part of the Web Development Internship Task 3
