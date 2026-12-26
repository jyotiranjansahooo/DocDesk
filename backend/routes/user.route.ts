import { Router } from "express";

import { register, login } from "../controller/user.controller.js";

import {
  registerUserSchema,
  loginUserSchema,
} from "../models/user/user.validation.js";

import { validate } from "../middleware/validate.middleware.js";

const router = Router();

// Register user
router.post(
  "/register",
  validate(registerUserSchema),
  register,
);

router.get("/refresh", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Refresh token route",
  });
});

// Login user
router.post(
  "/login",
  validate(loginUserSchema),
  login,
);

export default router;