

import express from "express";
import {
  addToCart,
  getCart,
  updateCartQty,
  removeFromCart,
  mergeCart,
} from "../controllers/cartController.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

router.post("/add", addToCart);
router.get("/", getCart);
router.put("/update", updateCartQty);
router.delete("/remove", removeFromCart);

// 🔥 IMPORTANT: call after login
router.post("/merge", verifyToken, mergeCart);
export default router;