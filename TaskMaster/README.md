# TaskMaster Pro

A full-stack task management system with JWT auth, users/tasks CRUD, PDF attachments (max 3), filtering/sorting/pagination, Swagger API docs, tests, Docker, and a polished, responsive React + Tailwind UI. Includes toast pop-ups for create/update/delete actions.

## Quick Start (with Docker)

1. Install Docker & Docker Compose.
2. In a terminal, `cd` into this folder.
3. Copy env files:  
   - `cp backend/.env.example backend/.env`  
   - `cp frontend/.env.example frontend/.env`
4. (Optional) Update secrets/URLs in `.env` files.
5. Run: `docker-compose up --build`
6. Open:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000
   - Swagger Docs: http://localhost:5000/api/docs
   - Mongo Express (optional): http://localhost:8081

## Quick Start (without Docker)

### Backend
1. Install Node.js (>=18) and MongoDB (or use MongoDB Atlas).
2. `cd backend`
3. `cp .env.example .env` and update `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`.
4. `npm install`
5. `npm run dev`
6. API at http://localhost:5000, Swagger at http://localhost:5000/api/docs

### Frontend
1. In new terminal: `cd frontend`
2. `cp .env.example .env` and ensure `VITE_API_URL` points to backend (e.g., `http://localhost:5000`)
3. `npm install`
4. `npm run dev`
5. App at http://localhost:5173

## Default Accounts
- After first register, set an admin by updating the user in DB or via tests. Alternatively, create an admin directly by POST `/api/users` with an admin token.

## Testing
- Backend: `cd backend && npm test`

## Features
- JWT auth, role-based access (admin/user)
- CRUD Users (admin) and Tasks (owner/admin)
- Attach up to 3 PDFs per task, view in task details
- Filter & sort by status, priority, due date; pagination
- Polished responsive UI with Tailwind + toast popups
- Swagger API docs
- Docker + docker-compose (backend, frontend, MongoDB, mongo-express)
- Basic Socket.IO realtime task updates (broadcast on changes)

