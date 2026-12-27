import express from "express";
import userRoutes from "./routes/user.route.js";
import { errorMiddleware } from "./middleware/error.middleware.js";

const app = express();

// Global middleware
app.use(express.json());

// API routes will go here
app.use("/api/v1/users", userRoutes);
// app.use("/api/v1/auth", authRoutes);

app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to the API",
  });
});
// Health check
app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
  });
});

app.use(errorMiddleware);

export default app;
