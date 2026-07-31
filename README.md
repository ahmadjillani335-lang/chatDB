# 🤖 ChatDB – AI-Powered Database Assistant

An AI-powered database management assistant that allows administrators to manage users using natural language instead of SQL.

Built with **React**, **Node.js**, **Express**, **PostgreSQL**, and **Google Gemini**.

---

## ✨ Features

- 🔐 JWT Authentication
- 🤖 Gemini-powered natural language understanding
- 💬 Conversational chat interface
- 🧠 Conversation memory
- 👥 User CRUD using plain English
- 🛡️ Role-based authorization
- 📱 Modern responsive UI
- ⚡ Fast React frontend
- 🗄 PostgreSQL database

---

## 🛠 Tech Stack

### Frontend

- React
- Axios
- CSS
- Vite

### Backend

- Node.js
- Express.js
- PostgreSQL
- bcrypt
- JWT
- Google Gemini API

---

## 📂 Project Structure

```
ChatDB
│
├── backend
│   ├── database
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── routes
│   │   └── services
│   └── package.json
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── services
│   │   └── App.jsx
│   └── package.json
│
└── README.md
```

---

# 🚀 How It Works

```
User
   │
   ▼
React Chat UI
   │
   ▼
Express API
   │
   ▼
Conversation Memory
   │
   ▼
Gemini
   │
   ▼
Intent Detection
   │
   ▼
Permission Check
   │
   ▼
Database Service
   │
   ▼
PostgreSQL
   │
   ▼
Natural Language Response
```

---

## Example Commands

### Create

```
Add Ahmad with email ahmad@gmail.com
```

### Find

```
Find admin@chatdb.com
```

### Update

```
Update ahmad@gmail.com city to Karachi
```

### Delete

```
Delete ahmad@gmail.com
```

### List

```
Show all users
```

---

## Authentication

Only authenticated users can access the assistant.

- JWT Authentication
- Password hashing with bcrypt
- Role-based authorization
- Admin-only CRUD operations

---

## Installation

### Clone

```bash
git clone https://github.com/ahmadjillani335-lang/ChatDB.git
```

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Environment Variables

### Backend

```
PORT=
JWT_SECRET=
DATABASE_URL=
GEMINI_API_KEY=
```

---

## Screenshots

### Login

> Add a screenshot here

### AI Chat

> Add a screenshot here

---

## Future Improvements

- Conversation history
- Multi-user workspaces
- Voice commands
- AI-generated SQL
- Audit logs
- Dashboard analytics
- Docker deployment

---

## Author

**Ahmad Jillani**

Software Engineer

GitHub:
https://github.com/ahmadjillani335-lang

---

## License

MIT