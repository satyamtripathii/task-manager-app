# 🚀 Task Manager App

A simple and clean **Full Stack Task Manager Application** that allows users to create, view, update, and delete tasks.
This project demonstrates core frontend and backend development skills, including API design, state management, and error handling.

---

## ✨ Features

* ✅ Add new tasks
* 📋 View all tasks
* ✔️ Mark tasks as completed
* ❌ Delete tasks
* ⏳ Loading & error handling
* 🔗 RESTful API integration

---

## 🛠️ Tech Stack

| Layer    | Technology        |
| -------- | ----------------- |
| Frontend | React.js          |
| Backend  | Node.js + Express |
| Storage  | In-memory (Array) |

---

## 📁 Project Structure

```
task-manager/
│
├── backend/
│   ├── server.js
│   └── routes/
│       └── tasks.js
│
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   └── components/
│   │       └── TaskList.js
│
└── README.md
```

---

## ⚙️ Getting Started

### 🔹 1. Clone the Repository

```bash
git clone https://github.com/your-username/task-manager.git
cd task-manager
```

---

### 🔹 2. Setup Backend

```bash
cd backend
npm init -y
npm install express cors
node server.js
```

📍 Backend will run on:
👉 http://localhost:5000

---

### 🔹 3. Setup Frontend

```bash
cd frontend
npx create-react-app .
npm start
```

📍 Frontend will run on:
👉 http://localhost:3000

---

## 🔗 API Endpoints

| Method | Endpoint   | Description            |
| ------ | ---------- | ---------------------- |
| GET    | /tasks     | Fetch all tasks        |
| POST   | /tasks     | Create a new task      |
| PATCH  | /tasks/:id | Toggle task completion |
| DELETE | /tasks/:id | Delete a task          |

---

## 📌 Task Data Model

```json
{
  "id": 1712660000000,
  "title": "Complete assignment",
  "completed": false,
  "createdAt": "2026-04-09T10:00:00Z"
}
```

---

## 🧠 Design Decisions

* 🔹 Used **in-memory storage** for simplicity and fast setup
* 🔹 Focused on **core functionality over UI design**
* 🔹 Followed **RESTful API principles**
* 🔹 Implemented **basic validation and error handling**
* 🔹 Kept code **modular and readable**

---

## ⚠️ Limitations

* ❗ Data is not persistent (resets on server restart)
* ❗ No authentication system
* ❗ Minimal UI styling

---

## 🚀 Future Improvements

* ✨ Add MongoDB for data persistence
* ✏️ Edit task title feature
* 🔍 Filter tasks (completed / pending)
* 🔐 Add authentication (JWT)
* 🎨 Improve UI/UX with modern styling

---

## 📸 Demo

<img width="1907" height="887" alt="image" src="https://github.com/user-attachments/assets/fcdd9310-5165-432a-bab6-a7b96155e7b6" />

---

## 🙌 Author

**Satyam Tripathi**
BTech CSE | Full Stack Developer

---

## ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub!

---
