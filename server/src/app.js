import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import taskRoutes from "./routes/taskRoutes.js";
import errorMiddleware from "./middlewares/errorMiddleware.js";

const app = express();

// =============================
// Middlewares
// =============================
app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  morgan(process.env.NODE_ENV === "production" ? "combined" : "dev")
);

// =============================
// Root Route
// =============================
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "🚀 Task Tracker API is running",
    version: "1.0.0",
    endpoints: {
      health: "/api/health",
      tasks: "/api/tasks",
    },
  });
});

// =============================
// Health Check
// =============================
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is healthy",
    timestamp: new Date().toISOString(),
  });
});

// =============================
// API Routes
// =============================
app.use("/api/tasks", taskRoutes);

// =============================
// 404 Handler
// =============================
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// =============================
// Global Error Handler
// =============================
app.use(errorMiddleware);

export default app;