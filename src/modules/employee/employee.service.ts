import Employee from "./employee.model.js";
import { AppError } from "../../middleware/errorHandler.js";

export async function create(
  userId: string,
  data: { name: string; employeeId: string; department?: string },
) {
  // userId 就是從 controller 傳進來的
  const employee = await Employee.create({ ...data, user: userId });
  return employee;
}

export async function findAll(userId: string) {
  const employees = await Employee.find({ user: userId });
  return employees;
}

export async function findById(userId: string, id: string) {
  const employee = await Employee.findOne({ _id: id, user: userId });
  if (!employee) {
    throw new AppError(404, "Employee not found");
  }
  return employee;
}

export async function update(
  userId: string,
  id: string,
  data: { name?: string; employeeId?: string; department?: string },
) {
  const employee = await Employee.findOneAndUpdate(
    { _id: id, user: userId },
    data,
    { new: true },
  );
  if (!employee) {
    throw new AppError(404, "Employee not found");
  }
  return employee;
}

export async function remove(userId: string, id: string) {
  const employee = await Employee.findOneAndDelete({ _id: id, user: userId });
  if (!employee) {
    throw new AppError(404, "Employee not found");
  }
  return employee;
}
