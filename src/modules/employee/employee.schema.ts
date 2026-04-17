import { z } from "zod";

export const createEmployeeSchema = z.object({
  name: z.string().min(1),
  employeeId: z.string().min(1),
  department: z.string().optional(),
});

//.partial() 會把所有欄位變成選填
export const updateEmployeeSchema = createEmployeeSchema.partial();
