import type { Response, NextFunction } from "express";
import type { AuthRequest } from "../../types/index.js";
import * as employeeService from "./employee.service.js";

export async function create(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const result = await employeeService.create(req.userId!, req.body);
    res.status(201).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}

export async function findAll(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const result = await employeeService.findAll(req.userId!);
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}

export async function findById(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const id = req.params.id as string; // ← 從 URL 拿員工 ID
    const userId = req.userId!; // ← 從 token 拿管理者 ID
    const result = await employeeService.findById(userId, id);
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}

export async function update(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const id = req.params.id as string;
    const userId = req.userId!;
    const data = req.body;
    const result = await employeeService.update(userId, id, data);
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}

export async function remove(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const id = req.params.id as string;
    const userId = req.userId!;
    await employeeService.remove(userId, id);
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
}
