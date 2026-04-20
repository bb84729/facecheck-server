import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import "./config/redis.js";
import authRoutes from "./modules/auth/auth.routes.js";
import employeeRoutes from "./modules/employee/employee.routes.js";
import checkinRoutes from "./modules/checkin/checkin.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/api/facecheck/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Routes
app.use("/api/facecheck/auth", authRoutes);
app.use("/api/facecheck/employees", employeeRoutes);
app.use("/api/facecheck/checkins", checkinRoutes);

// Error handler（一定要放在所有 routes 後面）
app.use(errorHandler);

// Start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
});
