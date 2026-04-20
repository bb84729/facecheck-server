import type { Response, NextFunction } from "express";
import type { AuthRequest } from "../../types/index.js";
import * as checkinService from "./checkin.service.js";

export async function create(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const { employeeId, type } = req.body;
    const result = await checkinService.create(req.userId!, employeeId, type);
    res.status(201).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}

export async function findToday(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const result = await checkinService.findToday(req.userId!);
    res.json({ success: true, data: result });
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
    const startDate = req.query.startDate as string | undefined;
    const endDate = req.query.endDate as string | undefined;
    const result = await checkinService.findAll(
      req.userId!,
      startDate,
      endDate,
    );
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}
