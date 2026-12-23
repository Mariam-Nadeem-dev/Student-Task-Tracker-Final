# TaskFlow — Student Task Tracker

Student: **[Your full name]** · Roll No: **[Your roll number]** · Option: **A — Student Task Tracker**

A full-stack CRUD application built for the Web Technologies Final Term Lab Exam (Fall 2026).

## Technology stack
- Frontend: React + Vite + JavaScript + CSS
- Backend: Node.js + Express REST API
- Database: Supabase PostgreSQL
- Hosting: Vercel (frontend) + Render (backend)

## Architecture
React frontend → Express REST API → Supabase PostgreSQL. The browser communicates only with the Express API. Supabase credentials stay in the backend environment.

## Setup

### 1. Database
In Supabase, open **SQL Editor → New query**, paste `supabase/schema.sql`, and click **Run**. It creates the `tasks` table and three sample tasks.

### 2. Backend
```powershell
cd backend
Copy-Item .env.example .env
npm install
```
Fill `backend/.env` with your Supabase Project URL and Supabase secret key. Then:
```powershell
npm run dev
```
Health check: `http://localhost:3000/api/health`

### 3. Frontend (second terminal)
```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```
Open `http://localhost:5173`.

## API
| Method | Path | Purpose |
|---|---|---|
| GET | `/api/items` | List tasks |
| GET | `/api/items/:id` | Get one task |
| POST | `/api/items` | Create task |
| PATCH | `/api/items/:id` | Update task fields |
| DELETE | `/api/items/:id` | Delete task |
| GET | `/api/health` | Health check |

## Environment variables
Backend `.env`: `PORT`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `FRONTEND_URL`.
Frontend `.env`: `VITE_API_URL` (the Express API base URL).

Never commit `.env` files. Use hosting dashboard environment variables in production.
