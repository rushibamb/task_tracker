import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import taskRoutes from './routes/taskRoutes.js';
import errorMiddleware from './middlewares/errorMiddleware.js';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Task Tracker API is running',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/tasks', taskRoutes);
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Task Tracker API is running 🚀",
    version: "1.0.0"
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

app.use(errorMiddleware);

export default app;
