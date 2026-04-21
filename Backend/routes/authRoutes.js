import express from "express";
import {
  register,
  verifyOtp,
  login,
  resendOtp,
  getMe,
  logout,
  getAllUsers
} from "../controllers/authController.js";

import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// ======================
// AUTH ROUTES
// ======================
router.post("/register", register);
router.post("/verify-otp", verifyOtp);
router.post("/login", login);
router.post("/resend-otp", resendOtp);
router.post("/logout", logout);
router.get("/all-users", getAllUsers);
// ======================
// CURRENT USER (IMPORTANT)
// ======================
router.get("/me", authMiddleware, getMe);

export default router;