


import Order from "../models/Order.js";
import UserCart from "../models/UserCart.js";
import GuestCart from "../models/GuestCart.js";
import { sendMail } from "../utils/sendEmail.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
// ======================
// ORDER ID GENERATOR
// ======================
const generateOrderId = () => {
  return `ORD-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
};


// export const placeOrder = async (req, res) => {
//   try {
//     const user = req.user;
//     const { shippingAddress } = req.body;

//     if (!user) {
//       return res.status(401).json({ msg: "Unauthorized" });
//     }

//     const cart = await UserCart.findOne({ userId: user.id }).populate(
//       "items.productId"
//     );

//     if (!cart || cart.items.length === 0) {
//       return res.status(400).json({ msg: "Cart is empty" });
//     }

//     const items = [];
//     const errors = [];

//     // ======================
//     // VALIDATE ITEMS SAFELY
//     // ======================
//     for (const item of cart.items) {
      
//       const product = item.productId;

//       // 🔥 FIX 1: product missing (IMPORTANT)
//       if (!product || !product._id) {
//         errors.push("Removed invalid product from cart");
//         continue;
//       }

//       if (!product.variants || product.variants.length === 0) {
//         errors.push(`No variants for ${product.name}`);
//         continue;
//       }

//       const variantIndex = product.variants.findIndex(
//         (v) => v.weight === item.weight
//       );

//       if (variantIndex === -1) {
//         errors.push(`Variant not found for ${product.name}`);
//         continue;
//       }

//       const variant = product.variants[variantIndex];

//       if (variant.stock < item.quantity) {
//         errors.push(`Insufficient stock for ${product.name}`);
//         continue;
//       }

//       const price = item.price || variant.currentPrice || 0;

//       items.push({
//         productId: product._id,
//         name: product.name,
//         weight: item.weight,
//         price,
//         quantity: item.quantity,
//         subTotal: price * item.quantity,
//         variantIndex,
//       });
//     }

//     // 🔥 FIX 2: no valid items
//     if (items.length === 0) {
//       return res.status(400).json({
//         msg: "No valid items in cart",
//         errors,
//       });
//     }

//     const totalAmount = items.reduce((sum, i) => sum + i.subTotal, 0);

//     // ======================
//     // CREATE ORDER
//     // ======================
//     const order = await Order.create({
//       orderId: generateOrderId(),
//       userId: user.id,
//       items,
//       billingAddress: {
//         name: user.name,
//         phone: user.phone,
//         email: user.email,
//         address: user.address?.line1 || "",
//       },
//       shippingAddress,
//       totalAmount,
//       status: "Placed",
//     });

//     // ======================
//     // STOCK UPDATE (SAFE)
//     // ======================
//     for (const item of cart.items) {
//       const productId =
//         typeof item.productId === "object"
//           ? item.productId?._id
//           : item.productId;

//       if (!productId) continue;

//       const product = await Product.findById(productId);

//       // 🔥 FIX 3: null check
//       if (!product) continue;

//       const vIndex = product.variants.findIndex(
//         (v) => v.weight === item.weight
//       );

//       if (vIndex !== -1) {
//         product.variants[vIndex].stock -= item.quantity;
//         await product.save();
//       }
//     }

//     // ======================
//     // CLEAR CART
//     // ======================
//     cart.items = [];
//     await cart.save();

//     return res.status(201).json({
//       msg: "Order placed successfully",
//       order,
//       errors: errors.length > 0 ? errors : undefined,
//     });

//   } catch (err) {
//     console.error("ORDER ERROR:", err);
//     res.status(500).json({ msg: err.message });
//   }
// };


export const placeOrder = async (req, res) => {
  try {
    const user = req.user;
    const { shippingAddress } = req.body;

    if (!user) {
      return res.status(401).json({ msg: "Unauthorized" });
    }

    const cart = await UserCart.findOne({ userId: user.id }).populate("items.productId");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ msg: "Cart is empty" });
    }

    const items = [];

    // ======================
    // SAFE VALIDATION
    // ======================
    for (const item of cart.items) {
      const product = item.productId;

      // ❌ product deleted or null
      if (!product) continue;

      // ❌ variants missing
      if (!Array.isArray(product.variants) || product.variants.length === 0) {
        continue;
      }

      const variant = product.variants.find(
        (v) => v.weight === item.weight
      );

      if (!variant) continue;

      if (variant.stock < item.quantity) continue;

      const price = item.price || variant.currentPrice || 0;

      items.push({
        productId: product._id,
        name: product.name,
        weight: item.weight,
        price,
        quantity: item.quantity,
        subTotal: price * item.quantity,
      });
    }

    if (items.length === 0) {
      return res.status(400).json({
        msg: "No valid items in cart",
      });
    }

    const totalAmount = items.reduce((sum, i) => sum + i.subTotal, 0);

    // ======================
    // CREATE ORDER
    // ======================
    const order = await Order.create({
      orderId: generateOrderId(),
      userId: user.id,
      items,
      billingAddress: {
        name: user.name,
        phone: user.phone,
        email: user.email,
        address: user.address?.line1 || "",
      },
      shippingAddress,
      totalAmount,
      status: "Placed",
    });

    // ======================
    // STOCK UPDATE SAFE
    // ======================
    for (const item of cart.items) {
      const productId =
        typeof item.productId === "object"
          ? item.productId?._id
          : item.productId;

      if (!productId) continue;

      const product = await Product.findById(productId);

      if (!product || !Array.isArray(product.variants)) continue;

      const vIndex = product.variants.findIndex(
        (v) => v.weight === item.weight
      );

      if (vIndex !== -1) {
        product.variants[vIndex].stock -= item.quantity;
        await product.save();
      }
    }

    // ======================
    // CLEAR CART
    // ======================
    cart.items = [];
    await cart.save();

    return res.status(201).json({
      msg: "Order placed successfully",
      order,
    });

  } catch (err) {
    console.error("ORDER ERROR FULL:", err);
    return res.status(500).json({
      msg: "Server error",
      error: err.message,
    });
  }
};



export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    // 🔥 1. find order safely
    const order = await Order.findOne({ orderId: id });

    if (!order) {
      return res.status(404).json({ msg: "Order not found" });
    }

    // 🔥 2. find user safely
    const user = await User.findById(order.userId).select("-password");

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    return res.json({
      order,
      user,
    });

  } catch (err) {
    console.error("GET ORDER ERROR:", err);
    return res.status(500).json({ msg: err.message });
  }
};
// ======================
// GET ALL ORDERS (ADMIN)
// ======================
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .sort({ createdAt: -1 })
      .populate("userId", "name email");

    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
// ======================
// GET USER ORDERS
// ======================
export const getUserOrders = async (req, res) => {
  try {
    const { userId } = req.params; // 👈 get from URL

    const orders = await Order.find({ userId })
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
// ======================
// DELETE ORDER (ADMIN)
// ======================
export const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findByIdAndDelete(id);

    if (!order) {
      return res.status(404).json({ msg: "Order not found" });
    }

    res.json({ msg: "Order deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
// ======================
// CANCEL ORDER (USER)
// ======================
export const cancelOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.body; // 👈 pass manually

    const order = await Order.findOne({ _id: id, userId });

    if (!order) {
      return res.status(404).json({ msg: "Order not found" });
    }

    if (order.status !== "Placed") {
      return res.status(400).json({ msg: "Cannot cancel this order" });
    }

    order.status = "Cancelled";
    await order.save();

    res.json({ msg: "Order cancelled", order });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};