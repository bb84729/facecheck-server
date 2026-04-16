import express from "express";
import connectDB from "./config/db.js";
import "./config/redis.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

// 先連接資料庫，再啟動 server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
});

// 放在最後面
app.use(errorHandler);
