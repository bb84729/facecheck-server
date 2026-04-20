import { z } from "zod";

export const createCheckinSchema = z.object({
  employeeId: z.string().min(1),
  type: z.enum(["in", "out"]),
});
