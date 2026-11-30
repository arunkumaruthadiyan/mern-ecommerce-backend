# 🛒 MERN Stack E-Commerce & Authentication Backend API

A production-grade, secure, and scalable RESTful API built with **Node.js, Express.js, MongoDB (Mongoose), and JWT Authentication**. Designed following clean architecture principles, centralized error handling, and robust data protection.

---

## 🚀 Key Highlights & Features

- **Robust Authentication & Security:**
  - Secure User Registration with automatic password hashing using **Mongoose Pre-Save Hooks** & **bcryptjs**.
  - **JWT (JSON Web Token)** based authentication with 7-day token expiration.
  - **Sensitive Data Protection:** Password field excluded by default using Mongoose `select: false` (similar to Laravel's `$hidden`).
  - Protected Routes with custom `protect` authentication middleware.

- **Clean Architecture & Best Practices:**
  - **Centralized Error Handling:** Global error middleware catching Mongoose Validation, Duplicate Key (11000), and unhandled runtime exceptions.
  - **Custom Async Handler:** Eliminates repetitive `try-catch` blocks across controllers.
  - **Standardized API Response Helper:** Uniform JSON response structure across all endpoints (`success`, `message`, `data`).
  - **404 Catch-All Handler:** Automatically intercepts invalid routes and returns structured JSON errors.

- **Database Architecture:**
  - Designed for high concurrency using **MongoDB 7.0 / MongoDB Atlas Cloud**.
  - Schema with embedded profile documents, timestamps, and wallet structure ready for **ACID DB Transactions**.

---

## 🛠️ Tech Stack

- **Runtime:** Node.js (v20+)
- **Framework:** Express.js
- **Database:** MongoDB & Mongoose ODM
- **Authentication:** JSON Web Tokens (jsonwebtoken) & bcryptjs
- **File Upload:** Multer (ready)
- **Dev Tools:** Nodemon, Dotenv, Cors

---

## 📁 Project Structure

```text
mern-ecommerce-backend/
├── config/
│   └── db.js                 # Database connection logic
├── controllers/
│   └── authController.js     # Auth & Profile business logic
├── middlewares/
│   ├── asyncHandler.js       # Async/await wrapper middleware
│   ├── auth.js               # JWT verification & route protection
│   └── errorHandler.js
