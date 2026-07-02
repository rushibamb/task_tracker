# Task Tracker Frontend

Modern, responsive React dashboard for managing tasks. Built with React 19, Vite, and Tailwind CSS.

## Features

- Create, read, update, and delete tasks
- Live search with debounce
- Filter by status and priority
- Sort tasks by multiple fields
- Pagination
- Task statistics dashboard
- Dark mode toggle with persistence
- Persistent filter state (localStorage)
- Toast notifications
- Delete confirmation modal
- Skeleton loading states
- 404 page
- API error handling with retry
- Fully responsive (mobile, tablet, desktop)

## Tech Stack

- React 19
- Vite
- React Router DOM
- Axios
- React Hook Form
- React Hot Toast
- Tailwind CSS v4
- Lucide React Icons
- Context API for state management

## Installation

```bash
cd client
npm install
```

## Environment Variables

Copy `.env.example` to `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

| Variable       | Description                    |
|----------------|--------------------------------|
| VITE_API_URL   | Backend API base URL           |

## Running the Frontend

Development:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

The app will be available at `http://localhost:5173`.

## Folder Structure

```
client/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── EmptyState.jsx
│   │   ├── FilterBar.jsx
│   │   ├── Loader.jsx
│   │   ├── Modal.jsx
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   ├── SkeletonLoader.jsx
│   │   ├── TaskCard.jsx
│   │   ├── TaskForm.jsx
│   │   └── TaskList.jsx
│   ├── context/
│   │   └── TaskContext.jsx
│   ├── hooks/
│   │   └── useTasks.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── NotFound.jsx
│   ├── services/
│   │   └── api.js
│   ├── utils/
│   │   └── constants.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Deployment (Vercel)

1. Push the `client` folder to a GitHub repository.
2. Import the project on [Vercel](https://vercel.com).
3. Set the root directory to `client`.
4. Add environment variable:
   - `VITE_API_URL` = your Render backend URL + `/api`
5. Deploy.

Build settings (auto-detected):
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

## Screenshots

> Add dashboard screenshots here after running the application.

## Future Improvements

- Drag-and-drop task reordering
- Kanban board view
- User authentication
- Offline support with service workers
- Task export (CSV/PDF)
- Keyboard shortcuts
