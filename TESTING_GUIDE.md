# Testing Guide for Books REST API

## Quick Start

1. Start the server:
   ```bash
   npm start
   ```
   The server should run on `http://localhost:3000`

2. **Option A: Use Web UI**
   - Open your browser and go to `http://localhost:3000`
   - Use the web interface to manage books

3. **Option B: Use Postman**
   - Download and install Postman from https://www.postman.com/downloads/
   - Open Postman
   - Click "Import"
   - Select `Books_API_Postman_Collection.json`
   - All endpoints will be pre-configured

## Testing the Web UI

### Step 1: Access the Web Interface
1. Start the server with `npm start`
2. Open your browser
3. Go to `http://localhost:3000`
4. You should see the Books REST API interface with:
   - Add New Book form (left side)
   - Search & Filter panel (right side)
   - Books Collection list (bottom)

### Step 2: Test Add Book
1. **Fill in the form:**
   - Book Title: "The Hobbit"
   - Author: "J.R.R. Tolkien"
2. **Click "Add Book"**
3. **Expected Result:**
   - Green success message appears
   - Form clears
   - New book appears in the list

### Step 3: Test View All Books
1. **Initial Load:**
   - Three default books should display:
     - To Kill a Mockingbird by Harper Lee
     - 1984 by George Orwell
     - The Great Gatsby by F. Scott Fitzgerald
2. **Statistics:**
   - Total Books count updates
   - Shows number of books in collection

### Step 4: Test Search/Filter
1. **Search by Title:**
   - Type "1984" in search box
   - Only 1984 should display
2. **Search by Author:**
   - Type "Harper" in search box
   - Only "To Kill a Mockingbird" should display
3. **Clear Search:**
   - Click "Clear Search"
   - All books reappear

### Step 5: Test Edit Book
1. **Click Edit on any book**
   - Modal dialog appears with title and author fields
2. **Update Information:**
   - Change title to: "1984 Revised Edition"
   - Change author to: "George Orwell (Revised)"
3. **Click "Update Book"**
4. **Expected Result:**
   - Success message
   - Modal closes
   - Book list updates with new information

### Step 6: Test Delete Book
1. **Click Delete on any book**
   - Confirmation dialog appears
2. **Click OK to confirm**
3. **Expected Result:**
   - Book disappears from list
   - Success message
   - Total Books count decreases

### Step 7: Test Error Handling
1. **Try adding book without title:**
   - Leave title blank
   - Add author
   - Click "Add Book"
   - Error message: "Please fill in all fields"
2. **Try adding book without author:**
   - Add title
   - Leave author blank
   - Click "Add Book"
   - Error message: "Please fill in all fields"

### Step 8: Test UI Responsiveness
1. **Resize browser window** to mobile size
2. **Verify:**
   - Layout adapts properly
   - Buttons are clickable
   - Text is readable
3. **Resize back to desktop** - layout adjusts

## Testing with Postman

### Test 1: Get All Books
1. Method: GET
2. URL: `http://localhost:3000/books`
3. Click Send
4. Expected Response (200 OK):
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

### Test 2: Get Specific Book
1. Method: GET
2. URL: `http://localhost:3000/books/1`
3. Click Send
4. Expected Response (200 OK):
   ```json
   {
     "success": true,
     "data": {
       "id": 1,
       "title": "To Kill a Mockingbird",
       "author": "Harper Lee"
     }
   }
   ```

### Test 3: Add New Book
1. Method: POST
2. URL: `http://localhost:3000/books`
3. Headers: `Content-Type: application/json`
4. Body (raw):
   ```json
   {
     "title": "The Catcher in the Rye",
     "author": "J.D. Salinger"
   }
   ```
5. Click Send
6. Expected Response (201 Created):
   ```json
   {
     "success": true,
     "message": "Book added successfully",
     "data": {
       "id": 4,
       "title": "The Catcher in the Rye",
       "author": "J.D. Salinger"
     }
   }
   ```

### Test 4: Update Book
1. Method: PUT
2. URL: `http://localhost:3000/books/1`
3. Headers: `Content-Type: application/json`
4. Body (raw):
   ```json
   {
     "title": "To Kill a Mockingbird (Revised Edition)"
   }
   ```
5. Click Send
6. Expected Response (200 OK):
   ```json
   {
     "success": true,
     "message": "Book updated successfully",
     "data": {
       "id": 1,
       "title": "To Kill a Mockingbird (Revised Edition)",
       "author": "Harper Lee"
     }
   }
   ```

### Test 5: Delete Book
1. Method: DELETE
2. URL: `http://localhost:3000/books/2`
3. Click Send
4. Expected Response (200 OK):
   ```json
   {
     "success": true,
     "message": "Book deleted successfully",
     "data": {
       "id": 2,
       "title": "1984",
       "author": "George Orwell"
     }
   }
   ```

### Test 6: Try Invalid ID (Error Handling)
1. Method: GET
2. URL: `http://localhost:3000/books/999`
3. Click Send
4. Expected Response (404 Not Found):
   ```json
   {
     "success": false,
     "message": "Book with ID 999 not found"
   }
   ```

### Test 7: Create Book without Required Fields (Validation)
1. Method: POST
2. URL: `http://localhost:3000/books`
3. Headers: `Content-Type: application/json`
4. Body (raw):
   ```json
   {
     "title": "Only Title"
   }
   ```
5. Click Send
6. Expected Response (400 Bad Request):
   ```json
   {
     "success": false,
     "message": "Title and author are required fields"
   }
   ```

## Dual API Endpoints

The project supports **two sets of endpoints** for flexibility:

### Postman Endpoints (Original)
- `GET /books`
- `GET /books/:id`
- `POST /books`
- `PUT /books/:id`
- `DELETE /books/:id`

### Frontend UI Endpoints (In public/index.html)
- `GET /api/books`
- `GET /api/books/:id`
- `POST /api/books`
- `PUT /api/books/:id`
- `DELETE /api/books/:id`

Both sets of endpoints work simultaneously and share the same in-memory data store!

## Complete Verification Checklist

### Web UI Tests
- [ ] Page loads at http://localhost:3000
- [ ] Default 3 books display
- [ ] Can add new book
- [ ] Success message shows after add
- [ ] Can edit book
- [ ] Can delete book with confirmation
- [ ] Search filters books by title
- [ ] Search filters books by author
- [ ] Clear Search button works
- [ ] Total Books count updates
- [ ] Responsive layout adapts to mobile

### Postman API Tests
- [ ] GET /books returns all books with count
- [ ] GET /books/:id returns specific book
- [ ] GET /books/:id returns 404 for invalid ID
- [ ] POST /books creates new book with ID 4+
- [ ] POST /books returns 400 for missing fields
- [ ] PUT /books/:id updates book correctly
- [ ] PUT /books/:id returns 404 for invalid ID
- [ ] DELETE /books/:id removes book
- [ ] DELETE /books/:id returns 404 for invalid ID
- [ ] All responses have proper status codes
- [ ] All responses have success flag
- [ ] Server is stable during all tests

### Key Features Verified
✓ REST API principles implemented
✓ CRUD operations working (GET, POST, PUT, DELETE)
✓ Proper HTTP methods used
✓ JSON request/response handling
✓ Middleware (express.json(), express.static()) working
✓ Error handling and validation
✓ Proper HTTP status codes (200, 201, 400, 404)
✓ Request/response objects properly used
✓ Web UI fully functional
✓ Static file serving working
✓ Both API endpoints (/books and /api/books) working

### Test 1: Get All Books
1. Method: GET
2. URL: `http://localhost:3000/books`
3. Click Send
4. Expected Response (200 OK):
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

### Test 2: Get Specific Book
1. Method: GET
2. URL: `http://localhost:3000/books/1`
3. Click Send
4. Expected Response (200 OK):
   ```json
   {
     "success": true,
     "data": {
       "id": 1,
       "title": "To Kill a Mockingbird",
       "author": "Harper Lee"
     }
   }
   ```

### Test 3: Add New Book
1. Method: POST
2. URL: `http://localhost:3000/books`
3. Headers: `Content-Type: application/json`
4. Body (raw):
   ```json
   {
     "title": "The Catcher in the Rye",
     "author": "J.D. Salinger"
   }
   ```
5. Click Send
6. Expected Response (201 Created):
   ```json
   {
     "success": true,
     "message": "Book added successfully",
     "data": {
       "id": 4,
       "title": "The Catcher in the Rye",
       "author": "J.D. Salinger"
     }
   }
   ```

### Test 4: Update Book
1. Method: PUT
2. URL: `http://localhost:3000/books/1`
3. Headers: `Content-Type: application/json`
4. Body (raw):
   ```json
   {
     "title": "To Kill a Mockingbird (Revised Edition)"
   }
   ```
5. Click Send
6. Expected Response (200 OK):
   ```json
   {
     "success": true,
     "message": "Book updated successfully",
     "data": {
       "id": 1,
       "title": "To Kill a Mockingbird (Revised Edition)",
       "author": "Harper Lee"
     }
   }
   ```

### Test 5: Delete Book
1. Method: DELETE
2. URL: `http://localhost:3000/books/2`
3. Click Send
4. Expected Response (200 OK):
   ```json
   {
     "success": true,
     "message": "Book deleted successfully",
     "data": {
       "id": 2,
       "title": "1984",
       "author": "George Orwell"
     }
   }
   ```

### Test 6: Try Invalid ID (Error Handling)
1. Method: GET
2. URL: `http://localhost:3000/books/999`
3. Click Send
4. Expected Response (404 Not Found):
   ```json
   {
     "success": false,
     "message": "Book with ID 999 not found"
   }
   ```

### Test 7: Create Book without Required Fields (Validation)
1. Method: POST
2. URL: `http://localhost:3000/books`
3. Headers: `Content-Type: application/json`
4. Body (raw):
   ```json
   {
     "title": "Only Title"
   }
   ```
5. Click Send
6. Expected Response (400 Bad Request):
   ```json
   {
     "success": false,
     "message": "Title and author are required fields"
   }
   ```

## Verification Checklist

- [ ] GET /books returns all books with count
- [ ] GET /books/:id returns specific book
- [ ] GET /books/:id returns 404 for invalid ID
- [ ] POST /books creates new book with ID 4+
- [ ] POST /books returns 400 for missing fields
- [ ] PUT /books/:id updates book correctly
- [ ] PUT /books/:id returns 404 for invalid ID
- [ ] DELETE /books/:id removes book
- [ ] DELETE /books/:id returns 404 for invalid ID
- [ ] All responses have proper status codes
- [ ] All responses have success flag
- [ ] Server is stable during tests

## Key Features Verified

✓ REST API principles implemented
✓ CRUD operations working
✓ Proper HTTP methods used
✓ JSON request/response handling
✓ Middleware (express.json()) working
✓ Error handling and validation
✓ Proper HTTP status codes
✓ Request/response objects properly used
