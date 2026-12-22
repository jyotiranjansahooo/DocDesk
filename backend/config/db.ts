
import mongoose from "mongoose";

let connectionPromise: Promise<typeof mongoose> | null = null;
let isShuttingDown = false;

// Database connection
export const connectDB = async (): Promise<typeof mongoose> => {
  if (isShuttingDown) {
    throw new Error("Database is shutting down");
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  if (connectionPromise) {
    return connectionPromise;
  }

  const URI = process.env.MONGO_URI;

  if (!URI) {
    throw new Error("MONGO_URI is missing from environment variables");
  }

  connectionPromise = mongoose
    .connect(URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      maxPoolSize: 20,
      minPoolSize: 5,
      maxIdleTimeMS: 60000,
      retryWrites: true,
    })
    .then(() => {
      console.log("MongoDB connected successfully");
      return mongoose;
    })
    .finally(() => {
      connectionPromise = null;
    });

  return connectionPromise;
};

// Connection monitoring
mongoose.connection.on("connecting", () => {
  console.log("Connecting to MongoDB...");
});

mongoose.connection.on("connected", () => {
  console.log("MongoDB connected");
});

mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB disconnected. Driver may attempt recovery.");
});

mongoose.connection.on("reconnected", () => {
  console.log("MongoDB reconnected");
});

mongoose.connection.on("error", (error) => {
  console.error("MongoDB error:", error.message);
});

// Database health check
export const isDBConnected = (): boolean => {
  return mongoose.connection.readyState === 1;
};

// Graceful database shutdown
export const disconnectDB = async (): Promise<void> => {
  if (isShuttingDown) return;

  isShuttingDown = true;

  try {
    await mongoose.disconnect();
    console.log("MongoDB disconnected gracefully");
  } catch (error) {
    console.error("MongoDB shutdown error:", error);
    throw error;
  }
};
