// controllers/dashboardController.js

import User from "../models/User.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";

// ======================
// DASHBOARD DATA
// ======================
export const getDashboardData = async (req, res) => {
  try {
    // COUNTS
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();

    // ======================
    // PRODUCT CATEGORY COUNT
    // ======================
    const products = await Product.find().populate("category");

    const categoryCount = {};

    products.forEach((product) => {
      const categoryName =
        product.category?.name || product.category || "Other";

      if (!categoryCount[categoryName]) {
        categoryCount[categoryName] = 0;
      }

      categoryCount[categoryName]++;
    });

    const productData = Object.keys(categoryCount).map((key) => ({
      name: key,
      value: categoryCount[key],
    }));

    // ======================
    // ORDER STATUS COUNT
    // ======================
    const orders = await Order.find();

    const statusCount = {
      Placed: 0,
      Cancelled: 0,
      Delivered: 0,
    };

    orders.forEach((order) => {
      if (statusCount[order.status] !== undefined) {
        statusCount[order.status]++;
      }
    });

    const orderData = Object.keys(statusCount).map((key) => ({
      name: key,
      value: statusCount[key],
    }));

    res.json({
      totalUsers,
      totalProducts,
      totalOrders,
      productData,
      orderData,
    });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};