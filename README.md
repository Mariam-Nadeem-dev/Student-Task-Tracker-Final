# TaskFlow — Student Task Tracker

**Student:** Mariam Nadeem  
**Roll Number:** 2622-4cs-017 
**Project Option:** A — Student Task Tracker  
**Course:** Web Technologies — Final Term Lab Exam  
**Semester:** Fall 2026

## 1. Project Overview

TaskFlow is a full-stack Student Task Tracker application designed to help students organize, manage, and track their daily academic tasks efficiently.

Users can create, view, update, delete, search, and filter tasks through a clean and user-friendly dashboard.

## 2. Key Features

- Add new tasks with title, description, priority, and due date.
- Edit existing tasks.
- Delete tasks.
- Mark tasks as Done or Pending.
- Search tasks by title.
- Filter tasks by status and priority.
- View task statistics and completion progress.
- Store task data in a Supabase PostgreSQL database.
- REST API integration between frontend and backend.

## 3. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | Supabase PostgreSQL |
| API | REST API |
| Deployment | Vercel and Render |
| Version Control | Git and GitHub |

## 4. Application Architecture

React Frontend → Express REST API → Supabase PostgreSQL

The frontend communicates with the backend through REST API endpoints. Database credentials remain on the backend and are not exposed to the browser.

## 5. Project Structure

```text
Student-Task-Tracker-Final/
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   └── items.js
│   │   ├── app.js
│   │   ├── db.js
│   │   ├── server.js
│   │   └── validate.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── supabase/
│   └── schema.sql
│
├── .gitignore
└── README.md
```

## 6. Installation and Setup

### Database Setup

1. Open your Supabase project.
2. Navigate to SQL Editor.
3. Open `supabase/schema.sql`.
4. Copy and execute the SQL script.

This creates the tasks table and sample records.

### Backend Setup

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Configure the backend `.env` file:

```env
PORT=3000
SUPABASE_URL=your_supabase_project_url
SUPABASE_SECRET_KEY=your_supabase_secret_key
FRONTEND_URL=http://localhost:5173
```

Start the backend:

```powershell
npm run dev
```

Backend health check:

`http://localhost:3000/api/health`

### Frontend Setup

Open a second terminal:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
```

Configure:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```powershell
npm run dev
```

Open `http://localhost:5173` in your browser.

## 7. REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/items` | Retrieve all tasks |
| GET | `/api/items/:id` | Retrieve a specific task |
| POST | `/api/items` | Create a new task |
| PATCH | `/api/items/:id` | Update an existing task |
| DELETE | `/api/items/:id` | Delete a task |
| GET | `/api/health` | Check backend status |

## 8. Database

**Database:** Supabase PostgreSQL

The `tasks` table stores task information, including:

- Task ID
- Title
- Description
- Priority
- Due Date
- Status
- Created At

## 9. Screenshots

Screenshots of the completed application will be added below.

- Main Dashboard
- Add Task Form
- Edit Task
- Search and Filter
- Task Statistics and Progress
- Database Records

## 10. Deployment

**Frontend Hosting:** Vercel  
Frontend URL: https://student-task-tracker-frontend.vercel.app

**Backend Hosting:** Render  
Backend URL: https://student-task-tracker-backend-one.vercel.app

Production environment variables must be configured through the respective hosting dashboards.

## 11. Version Control

Git and GitHub are used for source code management and project version control.

**GitHub Repository:**  
https://github.com/Mariam-Nadeem-dev/Student-Task-Tracker-Final

## 12. Security

- Environment variables are used for sensitive configuration.
- `.env` files are excluded from Git.
- Backend validation is applied to incoming task data.
- Invalid task IDs are rejected.
- Database communication is handled through the backend.

---

**TaskFlow — Organize Your Tasks, Track Your Progress, Achieve Your Goals!**