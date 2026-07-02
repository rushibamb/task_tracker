# Task Tracker API

Production-ready REST API for the MERN Task Tracker application. Built with Node.js, Express, and MongoDB.

## Features

- Full CRUD operations for tasks
- Search, filter, sort, and pagination
- Task statistics aggregation
- Input validation with express-validator
- Centralized error handling
- Security headers with Helmet
- CORS configuration for frontend integration
- Request logging with Morgan

## Tech Stack

- Node.js
- Express.js
- MongoDB & Mongoose
- express-validator
- Helmet, CORS, Morgan
- dotenv

## Installation

```bash
cd server
npm install
```

## Environment Variables

Copy `.env.example` to `.env` and fill in the values:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/task-track
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

| Variable    | Description                          |
|-------------|--------------------------------------|
| PORT        | Server port (default: 5000)          |
| MONGO_URI   | MongoDB Atlas connection string      |
| CLIENT_URL  | Frontend URL for CORS                |
| NODE_ENV    | `development` or `production`        |

## Running the Server

Development (with auto-reload):

```bash
npm run dev
```

Production:

```bash
npm start
```

The API will be available at `http://localhost:5000`.

## API Documentation

Base URL: `/api/tasks`

### Health Check

```
GET /api/health
```

### Get All Tasks

```
GET /api/tasks
```

Query parameters:

| Parameter | Type   | Description                                      |
|-----------|--------|--------------------------------------------------|
| status    | string | Filter by status (Pending, In Progress, Completed) |
| priority  | string | Filter by priority (Low, Medium, High)           |
| search    | string | Search in title and description                  |
| sortBy    | string | Sort field (title, status, priority, dueDate, createdAt) |
| order     | string | `asc` or `desc` (default: desc)                  |
| page      | number | Page number (default: 1)                         |
| limit     | number | Items per page (default: 9, max: 100)            |

**Response:**

```json
{
  "success": true,
  "data": [...],
  "statistics": {
    "total": 10,
    "pending": 3,
    "inProgress": 4,
    "completed": 3
  },
  "pagination": {
    "page": 1,
    "limit": 9,
    "total": 10,
    "totalPages": 2
  }
}
```

### Get Single Task

```
GET /api/tasks/:id
```

### Create Task

```
POST /api/tasks
```

**Body:**

```json
{
  "title": "Complete project",
  "description": "Finish the MERN task tracker",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2026-07-15T00:00:00.000Z"
}
```

### Update Task

```
PUT /api/tasks/:id
```

### Delete Task

```
DELETE /api/tasks/:id
```

## Folder Structure

```
server/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── middlewares/
│   │   ├── errorMiddleware.js
│   │   └── validateRequest.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── validators/
│   │   └── taskValidator.js
│   ├── app.js
│   └── server.js
├── .env.example
├── package.json
└── README.md
```

## Deployment (Render)

1. Push the `server` folder to a GitHub repository.
2. Create a new **Web Service** on [Render](https://render.com).
3. Connect your repository and set the root directory to `server`.
4. Configure:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add environment variables: `MONGO_URI`, `CLIENT_URL` (your Vercel URL), `NODE_ENV=production`.
6. Deploy and copy the Render URL for the frontend `VITE_API_URL`.

## Future Improvements

- User authentication and authorization
- Task categories and tags
- File attachments
- Email reminders for due dates
- Rate limiting and API versioning
- Unit and integration tests

## Screenshots

> Add API response screenshots or Postman collection exports here.
