# 📝 Blog API - Node.js & Express

A RESTful Blog API built using Node.js and Express.js with JWT authentication.

---

## 🚀 Project Overview

This project is a backend REST API for a blogging platform that supports:

- User Registration & Login
- JWT Authentication
- CRUD Operations for Blog Posts
- Protected Routes
- Global Error Handling
- Environment Configuration

---

## 🛠 Tech Stack

- Node.js
- Express.js
- JWT (jsonwebtoken)
- bcryptjs (Password Hashing)
- dotenv
- CORS

---

## 📁 Project Structure

blog-api/
│
├── server.js
├── package.json
├── .env.example
├── README.md
│
├── src/
│   ├── controllers/
│   │     ├── postController.js
│   │     └── userController.js
│   │
│   ├── routes/
│   │     ├── postRoutes.js
│   │     └── userRoutes.js
│   │
│   ├── middleware/
│         ├── auth.js
│         └── errorHandler.js

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/blog-api.git
cd blog-api
