
import express from "express";
import userRoutes from "./routes/user.route.js";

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

export default app;
