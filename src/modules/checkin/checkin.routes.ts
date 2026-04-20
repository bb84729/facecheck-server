import { Router } from "express";
import { authenticate } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { createCheckinSchema } from "./checkin.schema.js";
import * as checkinController from "./checkin.controller.js";

const router = Router();

router.post(
  "/",
  authenticate,
  validate(createCheckinSchema),
  checkinController.create,
);
router.get("/today", authenticate, checkinController.findToday);
router.get("/", authenticate, checkinController.findAll);

export default router;
