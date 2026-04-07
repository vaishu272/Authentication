import express from "express";
import {
  register,
  login,
  user,
  logout,
  updateProfile,
} from "../controllers/auth-controller.js";
import { validate } from "../middlewares/validate-middleware.js";
import { loginSchema, signupSchema } from "../validators/auth-validator.js";
import { authMiddleware } from "../middlewares/auth-middleware.js";

const router = express.Router();

router.post("/register", validate(signupSchema), register);

router.post("/login", validate(loginSchema), login);

router.put("/profile", authMiddleware, updateProfile);

router.get("/user", authMiddleware, user);

router.post("/logout", logout);

export default router;
