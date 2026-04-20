import Checkin from "./checkin.model.js";
import Employee from "../employee/employee.model.js";
import { AppError } from "../../middleware/errorHandler.js";

// 打卡（前端辨識成功後呼叫）
export async function create(
  userId: string,
  employeeId: string,
  type: "in" | "out",
) {
  // 確認員工存在且屬於這個管理者
  const employee = await Employee.findOne({ _id: employeeId, user: userId });
  if (!employee) {
    throw new AppError(404, "Employee not found");
  }

  const checkin = await Checkin.create({
    employee: employeeId,
    user: userId,
    type,
  });

  return checkin;
}

// 取得今天的打卡紀錄
export async function findToday(userId: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const checkins = await Checkin.find({
    user: userId,
    timestamp: { $gte: today, $lt: tomorrow },
  }).populate("employee", "name employeeId department");

  return checkins;
}

// 取得所有打卡紀錄（可選日期範圍）
export async function findAll(
  userId: string,
  startDate?: string,
  endDate?: string,
) {
  const query: any = { user: userId };

  if (startDate || endDate) {
    query.timestamp = {};
    if (startDate) query.timestamp.$gte = new Date(startDate);
    if (endDate) {
      const end = new Date(endDate);
      end.setDate(end.getDate() + 1);
      query.timestamp.$lt = end;
    }
  }

  const checkins = await Checkin.find(query)
    .populate("employee", "name employeeId department")
    .sort({ timestamp: -1 });

  return checkins;
}
