# TaskFlow — Full-Stack To-Do Application

A modern productivity app built with **React**, **Node.js/Express**, and **MongoDB Atlas**.

## Features

- ✅ Create, edit, delete, and manage tasks
- 🎯 Priority levels (low, medium, high) and status tracking
- 📅 Deadlines with overdue detection
- 🔍 Filter & sort by status, priority, deadline
- 📊 Productivity analytics (completion rate, productive hours, missed deadlines)
- 🛡️ Admin dashboard (user management, system stats)
- 🌙 Dark / Light mode toggle
- 🔐 JWT authentication (login/register)

---

## Project Structure

```
todo-app/
├── backend/
│   ├── config/db.js            # MongoDB connection
│   ├── controllers/            # Auth, Task, Analytics, Admin logic
│   ├── middleware/              # JWT auth & admin guards
│   ├── models/                 # User & Task schemas
│   ├── routes/                 # API route definitions
│   ├── seed.js                 # Seeds default admin account
│   └── server.js               # Express entry point
├── frontend/
│   └── src/
│       ├── api/axios.js        # Axios instance with JWT interceptor
│       ├── components/         # Reusable React components
│       ├── context/            # Auth & Theme context providers
│       ├── pages/              # Dashboard, Analytics, Admin pages
│       └── App.jsx             # Root component with routing
└── README.md
```

---

## Prerequisites

- **Node.js** v18+ and npm
- **MongoDB Atlas** account (free tier works fine)

---

## Setup Instructions

### 1. MongoDB Atlas

1. Go to [MongoDB Atlas](https://cloud.mongodb.com/) and create a free cluster
2. Create a database user with a username and password
3. Whitelist your IP address (or use `0.0.0.0/0` for development)
4. Get your connection string — it looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/todo-app?retryWrites=true&w=majority
   ```

### 2. Backend Setup

```bash
cd todo-app/backend

# Edit .env — replace MONGO_URI with your Atlas connection string
# MONGO_URI=mongodb+srv://youruser:yourpass@cluster0.xxxxx.mongodb.net/todo-app?retryWrites=true&w=majority

# Seed the admin account
npm run seed

# Start the backend server (port 5000)
npm run dev
```

### 3. Frontend Setup

```bash
cd todo-app/frontend

# Start the dev server (port 5173)
npm run dev
```

### 4. Open the App

Visit **http://localhost:5173** in your browser.

---

## Default Admin Account

| Email | Password |
|-------|----------|
| admin@todo.com | admin123 |

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Register new user |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/auth/me` | Yes | Get current user |
| GET | `/api/tasks` | Yes | Get tasks (with ?status, ?priority, ?sort) |
| POST | `/api/tasks` | Yes | Create task |
| PUT | `/api/tasks/:id` | Yes | Update task |
| DELETE | `/api/tasks/:id` | Yes | Delete task |
| GET | `/api/analytics` | Yes | Get productivity insights |
| GET | `/api/admin/users` | Admin | List all users with stats |
| GET | `/api/admin/stats` | Admin | System-wide statistics |
| GET | `/api/admin/users/:id/tasks` | Admin | Get a user's tasks |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, React Router v7, Axios |
| Backend | Node.js, Express 4, Mongoose 8 |
| Database | MongoDB Atlas |
| Auth | JWT (jsonwebtoken + bcryptjs) |
| Styling | Vanilla CSS with CSS custom properties |
