# User Management API

This is a simple RESTful API built with Express.js to manage a list of users. It supports basic CRUD operations: create, read, update, and delete user records.

---

## 🚀 Setup Instructions

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- npm (comes with Node.js)

### Installation and Running the Server

1. Create a new folder and add the project code (`index.js`)
2. Open a terminal in the project folder
3. Run the following commands:

```bash
npm install express
node index.js
```

The server will start running on:

```
http://localhost:3000
```

---

## 📖 API Documentation

### Base URL

```
http://localhost:3000
```

---

### 1. GET `/`

- **Description:** Root endpoint for testing
- **Response:**  
  `"HEllonworld"`

---

### 2. GET `/items`

- **Description:** Retrieve a list of all users
- **Response:**  
  `200 OK`  
  Returns a JSON array of users

**Example:**
```json
[
  {
    "id": 1,
    "name": "John Smith",
    "location": "New York, USA"
  },
  {
    "id": 2,
    "name": "Maria Garcia",
    "location": "Madrid, Spain"
  }
]
```

---

### 3. GET `/items/:id`

- **Description:** Retrieve a user by their ID
- **Params:** `id` (number)
- **Responses:**
  - `200 OK` - Returns the user object
  - `404 Not Found` - User not found
  - `500 Internal Server Error` - Invalid ID or unexpected error

---

### 4. POST `/items`

- **Description:** Create a new user
- **Request Body:**
```json
{
  "name": "Jane Doe",
  "location": "Berlin, Germany"
}
```

- **Responses:**
  - `200 OK` - Returns the newly created user
  - `400 Bad Request` - If `name` or `location` is missing

---

### 5. PUT `/items/:id`

- **Description:** Update a user's `name` or `location`
- **Params:** `id` (number)
- **Request Body:**
```json
{
  "field": "name",
  "value": "Updated Name"
}
```

- **Responses:**
  - `200 OK` - Returns updated user
  - `400 Bad Request` - Invalid or missing field/value
  - `404 Not Found` - User not found

---

### 6. DELETE `/items/:id`

- **Description:** Delete a user by ID
- **Params:** `id` (number)
- **Responses:**
  - `200 OK` - Returns deleted user
  - `404 Not Found` - If user doesn't exist

---

### 7. All Other Routes

- Any undefined routes will return:
```
Page not found
```

---

## 🛠 Notes

- Data is stored **in-memory**. It will reset when the server restarts.
- Use tools like **Postman**, **Insomnia**, or **curl** to test the API endpoints.
- This project is ideal for beginners learning Express.js and RESTful APIs.

---

## 📄 License

This project is free for educational and personal use.