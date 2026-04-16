import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

// 自訂錯誤 class
export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
  ) {
    super(message);
  }
}

// 全域錯誤處理 middleware
export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (err instanceof ZodError) {
    res.status(400).json({
      success: false,
      error: "Validation failed",
      details: err.issues.map((e) => ({
        field: e.path.join("."),
        message: e.message,
      })),
    });
    return;
  }
  // 自訂的 AppError，用它帶的 statusCode
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      error: err.message,
    });
    return;
  }

  // 其他未預期的錯誤
  console.error("Unexpected error:", err);
  res.status(500).json({
    success: false,
    error: "Internal server error",
  });
}
