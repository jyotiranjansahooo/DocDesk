import type {
  Request,
  Response,
  NextFunction,
  ErrorRequestHandler,
} from "express";

import mongoose from "mongoose";

// Custom application error
export class AppError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
  ) {
    super(message);
    this.name = "AppError";

    Error.captureStackTrace(this, this.constructor);
  }
}

// Centralized error handler
export const errorMiddleware: ErrorRequestHandler = (
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  if (res.headersSent) {
    next(error);
    return;
  }

  let statusCode = 500;
  let message = "Internal server error";

  // Our custom application errors
  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
  }

  // MongoDB duplicate key error
  else if (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === 11000
  ) {
    statusCode = 409;
    message = "Email or phone number already exists";
  }

  // Mongoose validation error
  else if (error instanceof mongoose.Error.ValidationError) {
    statusCode = 400;
    message = error.message;
  }

  // Invalid MongoDB ObjectId
  else if (error instanceof mongoose.Error.CastError) {
    statusCode = 400;
    message = "Invalid resource ID";
  }

  // Log unexpected errors
  if (statusCode === 500) {
    console.error("Internal server error:", error);
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV !== "production" &&
      error instanceof Error && {
        stack: error.stack,
      }),
  });
};