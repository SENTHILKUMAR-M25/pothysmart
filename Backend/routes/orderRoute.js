
import express from "express";
import {
  placeOrder,
  getAllOrders,
  getUserOrders,
  deleteOrder,
  cancelOrder,
  getOrderById
} from "../controllers/orderController.js";
import { Middleware } from "../middleware/auth.js";

const router = express.Router();

// PLACE ORDER
router.post("/place", Middleware, placeOrder);

router.get("/:orderId", getOrderById);
// GET USER ORDERS
router.get("/my-orders",  getUserOrders);

// GET ALL ORDERS (ADMIN)
router.get("/all",  getAllOrders);

// DELETE ORDER (ADMIN)
router.delete("/:id",  deleteOrder);

// CANCEL ORDER (USER)
router.put("/cancel/:id",  cancelOrder);

export default router;