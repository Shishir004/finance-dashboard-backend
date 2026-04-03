# 💰 Finance Dashboard Backend

## 🚀 Overview

This is a backend system for a Finance Dashboard application that manages financial records with role-based access control and provides summary analytics.

The system is designed with clean architecture principles, focusing on scalability, maintainability, and proper separation of concerns.

---

## 🛠 Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication
* Swagger (API Documentation)

---

## 🔐 Features

### 👤 User & Role Management

* Register and login users
* Role-based access control (Admin, Analyst, Viewer)
* User status management (active/inactive)

### 💰 Financial Records

* Create, update, delete records
* Filter records (date, type, category)
* Secure access based on roles

### 📊 Dashboard Analytics

* Total income
* Total expenses
* Net balance
* Record counts
* Aggregated insights

### ⚙️ Backend Quality

* Input validation
* Error handling (custom error structure)
* Rate limiting & security middleware
* Clean architecture (controllers, services, middleware)

---

## 📄 API Documentation

Swagger UI available at:

```
http://localhost:5000/api-docs
```

(After deployment, replace with live URL)

---

## 📦 Project Structure

```
src/
 ├── config/
 ├── controllers/
 ├── middleware/
 ├── models/
 ├── routes/
 ├── services/
 ├── utils/
 ├── validators/
 └── app.js
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```
git clone https://github.com/Shishir004/finance-dashboard-backend.git
cd finance-dashboard-backend/backend
```

### 2. Install dependencies

```
npm install
```

### 3. Setup environment variables

Create a `.env` file using `.env.example`

```
PORT=5000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secret
```

### 4. Run the server

```
npm start
```

---

## 🧪 Example API Endpoints

### Auth

* POST `/api/v1/auth/register`
* POST `/api/v1/auth/login`

### Records

* GET `/api/v1/records`
* POST `/api/v1/records`

### Dashboard

* GET `/api/v1/dashboard/summary`

---

## 🔐 Role-Based Access

| Role    | Permissions                |
| ------- | -------------------------- |
| Viewer  | Read-only access           |
| Analyst | Read + analytics           |
| Admin   | Full access (CRUD + users) |

---

## 📌 Notes

* This project follows industry-level backend practices
* Designed for evaluation of backend architecture and logic
* Uses JWT for secure authentication

---

## 👨‍💻 Author

Shishir Tiwari
