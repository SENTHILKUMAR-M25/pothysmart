import UserCart from "../models/UserCart.js";
import GuestCart from "../models/GuestCart.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import User from "../models/User.js";

// ======================
// ORDER ID GENERATOR
// ======================
const generateOrderId = () => {
  return `ORD-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
};



// ======================================================
// ADD TO CART (USER + GUEST)
// ======================================================


export const addToCart = async (req, res) => {
  try {
    const { productId, weight, quantity = 1, sessionId } = req.body;
    const userId = req.user?.id;

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ msg: "Product not found" });

    const variant = product.variants.find(v => v.weight === weight);
    if (!variant) return res.status(404).json({ msg: "Variant not found" });

    const price = variant.currentPrice;

    let cart;

    // =========================
    // 🔥 USER CART (PRIORITY)
    // =========================
    if (userId) {
      cart = await UserCart.findOne({ userId });

      if (!cart) {
        cart = await UserCart.create({ userId, items: [] });
      }

    } else {
      // =========================
      // 🔥 GUEST CART
      // =========================
      const sid = sessionId || crypto.randomUUID(); // 🔥 fallback fix

      cart = await GuestCart.findOne({ sessionId: sid });

      if (!cart) {
        cart = await GuestCart.create({ sessionId: sid, items: [] });
      }
    }

    // =========================
    // ADD / UPDATE ITEM
    // =========================
    const existing = cart.items.find(
      i =>
        i.productId.toString() === productId &&
        i.weight === weight
    );

    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.items.push({
        productId,
        weight,
        price,
        quantity,
      });
    }

    await cart.save();

    return res.json({
      msg: userId ? "Added to USER cart" : "Added to GUEST cart",
      cart,
    });

  } catch (err) {
    console.error("ADD CART ERROR:", err);
    res.status(500).json({ msg: err.message });
  }
};
// ======================================================
// GET CART
// ======================================================
export const getCart = async (req, res) => {
  try {
    const userId = req.user?.id;
    const sessionId = req.query.sessionId;

    let cart;

    if (userId) {
      cart = await UserCart.findOne({ userId }).populate("items.productId");
    } else {
      cart = await GuestCart.findOne({ sessionId }).populate("items.productId");
    }

    if (!cart) return res.json({ items: [], totalPrice: 0 });

    const items = cart.items.map(item => {
      const price =
        item.price ||
        item.productId?.variants?.find(v => v.weight === item.weight)?.currentPrice ||
        0;

      return {
        ...item.toObject(),
        price,
        subTotal: price * item.quantity,
      };
    });

    const totalPrice = items.reduce((sum, i) => sum + i.subTotal, 0);

    res.json({ items, totalPrice });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};



// ======================================================
// REMOVE ITEM
// ======================================================
export const removeFromCart = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { sessionId, productId, weight } = req.query;

    let cart;

    if (userId) {
      cart = await UserCart.findOne({ userId });
    } else {
      cart = await GuestCart.findOne({ sessionId });
    }

    if (!cart) return res.status(404).json({ msg: "Cart not found" });

    cart.items = cart.items.filter(
      i => !(i.productId.toString() === productId && i.weight === weight)
    );

    await cart.save();

    res.json({ msg: "Removed", cart });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};



// ======================================================
// UPDATE QUANTITY
// ======================================================
export const updateCartQty = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { sessionId, productId, weight, quantity } = req.body;

    let cart;

    if (userId) {
      cart = await UserCart.findOne({ userId });
    } else {
      cart = await GuestCart.findOne({ sessionId });
    }

    if (!cart) return res.status(404).json({ msg: "Cart not found" });

    const item = cart.items.find(
      i => i.productId.toString() === productId && i.weight === weight
    );

    if (!item) return res.status(404).json({ msg: "Item not found" });

    item.quantity = quantity;

    await cart.save();

    res.json({ msg: "Updated", cart });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};



// ======================================================
// MERGE CART AFTER LOGIN
// ======================================================
export const mergeCart = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { sessionId } = req.body;

    if (!userId) return res.status(401).json({ msg: "Unauthorized" });

    const guestCart = await GuestCart.findOne({ sessionId });

    if (!guestCart) {
      return res.json({ msg: "No guest cart" });
    }

    let userCart = await UserCart.findOne({ userId });

    if (!userCart) {
      userCart = await UserCart.create({
        userId,
        items: guestCart.items,
      });

      await GuestCart.deleteOne({ _id: guestCart._id });

      return res.json({ msg: "Merged", cart: userCart });
    }

    for (let gItem of guestCart.items) {
      const existing = userCart.items.find(
        i =>
          i.productId.toString() === gItem.productId.toString() &&
          i.weight === gItem.weight
      );

      if (existing) {
        existing.quantity += gItem.quantity;
      } else {
        userCart.items.push(gItem);
      }
    }

    await userCart.save();
    await GuestCart.deleteOne({ _id: guestCart._id });

    res.json({ msg: "Cart merged", cart: userCart });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
