import { Router } from "express";
import { validate } from "../../middleware/validate.js";
import { authenticate } from "../../middleware/auth.js";
import { registerSchema, loginSchema, refreshSchema } from "./auth.schema.js";
import * as authController from "./auth.controller.js";
import type { AuthRequest } from "../../types/index.js";

const router = Router();

router.post("/register", validate(registerSchema), authController.register);
router.post("/login", validate(loginSchema), authController.login);
router.post("/refresh", validate(refreshSchema), authController.refresh);
router.post("/logout", authenticate, authController.logout);
router.get("/me", authenticate, (req: AuthRequest, res) => {
  res.json({ success: true, data: { userId: req.userId } });
});

export default router;
