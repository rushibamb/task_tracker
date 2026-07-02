<<<<<<< HEAD
# Task Tracker — MERN Stack Application

A production-ready full-stack task management application built with the MERN stack. Features a modern SaaS-style dashboard with CRUD operations, search, filtering, sorting, pagination, and real-time UI updates.

## Project Structure

```
task-track/
├── client/          # React 19 + Vite frontend
└── server/          # Node.js + Express backend
```

## Features

- Full task CRUD with validation
- Search, filter, sort, and pagination
- Task statistics (Total, Pending, In Progress, Completed)
- Dark mode with persistence
- Responsive design for all devices
- Toast notifications and confirmation dialogs
- Centralized error handling
- Production-ready architecture

## Tech Stack

| Layer    | Technologies |
|----------|-------------|
| Frontend | React 19, Vite, Tailwind CSS, React Router, Axios, React Hook Form |
| Backend  | Node.js, Express, Mongoose, express-validator |
| Database | MongoDB Atlas |
| Deploy   | Vercel (frontend), Render (backend) |

## Quick Start

### Prerequisites

- Node.js 18+
- MongoDB Atlas account

### 1. Backend Setup

```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run dev
```

### 2. Frontend Setup

```bash
cd client
npm install
cp .env.example .env
# Ensure VITE_API_URL points to your backend
npm run dev
```

### 3. Open the App

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

## Environment Variables

### Backend (`server/.env`)

```env
PORT=5000
MONGO_URI=mongodb+srv://...
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### Frontend (`client/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

## API Endpoints

| Method | Endpoint          | Description        |
|--------|-------------------|--------------------|
| GET    | /api/health       | Health check       |
| GET    | /api/tasks        | List tasks         |
| GET    | /api/tasks/:id    | Get single task    |
| POST   | /api/tasks        | Create task        |
| PUT    | /api/tasks/:id    | Update task        |
| DELETE | /api/tasks/:id    | Delete task        |

See [server/README.md](./server/README.md) for full API documentation.

## Deployment

### Backend → Render

1. Create a Web Service on Render
2. Root directory: `server`
3. Build: `npm install` | Start: `npm start`
4. Set env vars: `MONGO_URI`, `CLIENT_URL`, `NODE_ENV=production`

### Frontend → Vercel

1. Import project on Vercel
2. Root directory: `client`
3. Set `VITE_API_URL` to your Render API URL + `/api`

## Screenshots

> Add application screenshots here.

## Future Improvements

- User authentication and multi-tenant support
- Real-time updates with WebSockets
- Task categories and subtasks
- Email notifications
- Automated testing (Jest, Cypress)

## License

MIT
=======
# task-tracker
A modern full-stack Task Tracker built with the MERN Stack featuring CRUD operations, REST APIs, MongoDB integration, responsive UI, filtering, sorting, and real-time task management.
>>>>>>> c72f18769b9e59c254f72869499b53d36baad1e4
