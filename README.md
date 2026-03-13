# 🗄️ The Data Hub — REST API Server

A beginner-friendly REST API server built with **Node.js** and **Express** as part of the Fullstack Developer Track B project.

---

## 🚀 Tech Stack

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)

---

## ✅ Features

- Full **CRUD** operations for Blog Posts
- In-memory mock database using a JavaScript array
- Proper **HTTP status codes** (200, 201, 400, 404)
- **Error handling** for missing fields and invalid IDs
- Tested with **Postman**

---

## 📋 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/posts` | Get all blog posts |
| `GET` | `/posts/:id` | Get a single post by ID |
| `POST` | `/posts` | Create a new post |
| `PUT` | `/posts/:id` | Update a post by ID |
| `DELETE` | `/posts/:id` | Delete a post by ID |

---

## ⚙️ Setup & Run

```bash
# 1. Clone the repo
git clone https://github.com/your-username/data-hub.git

# 2. Move into the folder
cd data-hub

# 3. Install dependencies
npm install

# 4. Start the server
node server.js
```

Server runs on **http://localhost:5000**

---

## 🧪 Sample Request (POST /posts)

**Body (JSON):**
```json
{
  "title": "My First Post",
  "content": "Hello from the Data Hub!",
  "author": "Your Name"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Post created successfully.",
  "data": {
    "id": 1,
    "title": "My First Post",
    "content": "Hello from the Data Hub!",
    "author": "Your Name",
    "createdAt": "2026-03-13T10:05:00.000Z"
  }
}
```

---

## 📁 Project Structure

```
data-hub/
├── server.js       ← All server logic
├── package.json    ← Project config & dependencies
└── README.md       ← You are here
```

---

## 👤 Author

Made with ❤️ as part of the Fullstack Developer Bootcamp — Track B
