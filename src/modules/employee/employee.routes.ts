import { Router } from "express";
import { validate } from "../../middleware/validate.js";
import { authenticate } from "../../middleware/auth.js";
import {
  createEmployeeSchema,
  updateEmployeeSchema,
} from "./employee.schema.js";
import * as employeeController from "./employee.controller.js";

const router = Router();

router.post(
  "/",
  authenticate,
  validate(createEmployeeSchema),
  employeeController.create,
);
router.get("/", authenticate, employeeController.findAll);
router.get("/:id", authenticate, employeeController.findById);
router.put(
  "/:id",
  authenticate,
  validate(updateEmployeeSchema),
  employeeController.update,
);
router.delete("/:id", authenticate, employeeController.remove);

export default router;
