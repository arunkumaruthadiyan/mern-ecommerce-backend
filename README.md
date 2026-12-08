# 🛒 MERN Stack E-Commerce Backend API *(Work In Progress)*

> **🚧 Project Status: Work In Progress (Under Active Development)**
>
> This e-commerce backend repository is **not fully completed yet** — it is currently under active development while specifications and core modules are still being built and refined. Authentication & Profile APIs are implemented; Product Catalog, Cart, Order, Payment, and File Upload modules are currently in progress.

A RESTful API built with **Node.js, Express.js, MongoDB (Mongoose), and JWT Authentication**, designed following clean architecture principles, centralized error handling, and structured JSON responses.

---

## 📌 Development Progress & Roadmap

### ✅ Completed Modules
- **Project Setup & DB Connection:** Express 5 server setup (`server.js`), MongoDB connection (`config/db.js`), environment configuration (`.example-env`), and CORS/JSON parsing.
- **Authentication & User Profile (`routes/authRoutes.js`, `controllers/authController.js`):**
  - User Registration (`POST /api/auth/register`) with `bcryptjs` password hashing & Mongoose hooks.
  - User Login (`POST /api/auth/login`) with JWT authentication.
  - Logout endpoint (`POST /api/auth/logout`).
  - Protected Profile endpoints (`GET /api/auth/profile`, `PUT /api/auth/profile`) via `protect` JWT middleware (`middlewares/auth.js`).
- **Core Infrastructure:**
  - Centralized Error Handler (`middlewares/errorHandler.js`) for Mongoose Validation & Duplicate Key (`11000`) errors.
  - Custom Async Handler (`middlewares/asyncHandler.js`) and standardized response helper (`utils/responseHelper.js`).
  - 404 Catch-All JSON route handler.

### 🚧 In Progress / Planned Features
- [ ] E-Commerce Specifications finalization & database schema expansion
- [ ] Product & Category Management (`Product` model, CRUD, filtering, pagination)
- [ ] Image Upload integration with `multer` & static asset serving
- [ ] Shopping Cart & Wishlist APIs
- [ ] Order Management & Checkout workflow (ACID transactions)
- [ ] Payment Gateway Integration & Unit/Integration Tests

---

## 🛠️ Tech Stack

- **Runtime:** Node.js (v20+)
- **Framework:** Express.js (v5)
- **Database:** MongoDB & Mongoose ODM
- **Authentication:** JSON Web Tokens (`jsonwebtoken`) & `bcryptjs`
- **File Upload:** Multer *(package installed — integration in progress)*
- **Dev Tools:** Nodemon, Dotenv, CORS

---

## 📁 Current Project Structure

```text
mern-ecommerce-backend/
├── config/
│   └── db.js                 # Database connection logic
├── controllers/
│   └── authController.js     # Auth & Profile business logic
├── middlewares/
│   ├── asyncHandler.js       # Async/await wrapper middleware
│   ├── auth.js               # JWT verification & route protection
│   └── errorHandler.js       # Centralized global error handler
├── models/
│   └── User.js               # User schema & password hooks
├── routes/
│   └── authRoutes.js         # Auth & Profile API routes
├── utils/
│   └── responseHelper.js     # Standardized JSON response helper
├── .example-env              # Sample environment variables
├── package.json
└── server.js                 # Express app entry point
```

---

## ⚙️ Local Setup (Current Build)

```bash
npm install
# Copy .example-env to .env and configure MONGO_URI, JWT_SECRET, PORT
npm run dev
```
