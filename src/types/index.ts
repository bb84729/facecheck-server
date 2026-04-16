import { Request } from "express";

// 擴充 Request 型別，加上 userId
export interface AuthRequest extends Request {
  userId?: string;
}
