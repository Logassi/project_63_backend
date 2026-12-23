import "dotenv/config";

import express, {
  type Request,
  type Response,
  type ErrorRequestHandler,
} from "express";

import cors from "cors";
import helmet from "helmet";

// ==========================================
// INITIALIZE EXPRESS
// ==========================================

const app = express();

// ==========================================
// CONFIGURATION
// ==========================================

const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";

// ==========================================
// MIDDLEWARE
// ==========================================

// Security HTTP headers
app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: CLIENT_URL,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  }),
);

// Parse incoming JSON requests
app.use(express.json({ limit: "10kb" }));

// ==========================================
// ROUTES
// ==========================================

// Health check
app.get("/api/health", (_req: Request, res: Response) => {
  console.log("Health check endpoint hit");
  res.status(200).json({
    success: true,
    message: "Dental Clinic API is running!",
    timestamp: new Date().toISOString(),
  });
});

// ==========================================
// 404 HANDLER
// ==========================================

app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// ==========================================
// GLOBAL ERROR HANDLER
// ==========================================

const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error("Server Error:", err);

  res.status(500).json({
    success: false,
    message:
      process.env.NODE_ENV === "production"
        ? "Internal server error"
        : err instanceof Error
          ? err.message
          : "Unknown error",
  });
};

app.use(errorHandler);

// ==========================================
// EXPORT EXPRESS APP
// ==========================================

export default app;
