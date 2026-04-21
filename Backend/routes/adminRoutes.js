
import { adminRegister, adminLogin } from "../controllers/adminController.js";
import { deleteUser, getAllUsers } from "../controllers/authController.js";
import { authMiddleware } from "../middleware/auth.js";
import { adminOnly } from "../middleware/admin.js";

import express from "express";
 const router = express.Router();

// ======================
// ADMIN AUTH
// ======================
router.post("/register", adminRegister);
router.post("/login", adminLogin);

// ======================
// USER MANAGEMENT (ADMIN ONLY)
// ======================
router.get("/users", authMiddleware, adminOnly, getAllUsers);

router.delete("/user/:id", authMiddleware, adminOnly, deleteUser);

export default router;