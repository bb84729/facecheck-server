import { Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AuthRequest } from "../types/index.js";
import { AppError } from "./errorHandler.js";

export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    // 從 Header 取得 token
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(new AppError(401, "No token provided"));
    }

    // 取出 token（去掉 "Bearer " 前綴）
    const token = authHeader.split(" ")[1];

    // 驗證 token
    const decoded = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET as string,
    ) as { userId: string };

    // 把 userId 存到 req，讓後續的 controller 可以用
    req.userId = decoded.userId;

    next();
  } catch (error) {
    next(new AppError(401, "Invalid token"));
  }
};
