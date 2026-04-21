import mongoose from "mongoose";
import UserCart from "../models/Cart.js";
import GuestCart from "../models/GuestCart.js";
import Product from "../models/Product.js";

// ======================
// ADD TO CART
// ======================



export const addToCart = async (req, res) => {
  try {
    const { productId, weight, quantity = 1, userId, sessionId } = req.body;

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ msg: "Product not found" });

    const variant = product.variants.find(v => v.weight === weight);
    if (!variant) return res.status(404).json({ msg: "Variant not found" });

    const price = variant.currentPrice;

    const Model = userId ? UserCart : GuestCart;
    const query = userId ? { userId } : { sessionId };

    let cart = await Model.findOne(query);

    if (!cart) {
      cart = await Model.create({
        ...query,
        items: [],
      });
    }

    const existing = cart.items.find(
      i => i.productId.toString() === productId && i.weight === weight
    );

    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.items.push({
        productId,
        weight,
        price, // ✅ FIXED PRICE
        quantity,
      });
    }

    await cart.save();

    res.json({ msg: "Added to cart", cart });
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: err.message });
  }
};



export const getCart = async (req, res) => {
  try {
    const { userId, sessionId } = req.query;

    const Model = userId ? UserCart : GuestCart;
    const query = userId ? { userId } : { sessionId };

    const cart = await Model.findOne(query).populate("items.productId");

    if (!cart) {
      return res.json({ items: [], totalPrice: 0 });
    }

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

    const totalPrice = items.reduce((a, i) => a + i.subTotal, 0);

    res.json({
      ...cart.toObject(),
      items,
      totalPrice,
    });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


export const mergeCart = async (req, res) => {
  try {
    const { userId, sessionId } = req.body;

    const guestCart = await GuestCart.findOne({ sessionId });
    let userCart = await UserCart.findOne({ userId });

    if (!guestCart) {
      return res.json({ msg: "No guest cart" });
    }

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
        (i) =>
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


export const removeFromCart = async (req, res) => {
  try {
    const { userId, sessionId, productId, weight } = req.body;

    const cart = await Cart.findOne(
      userId ? { userId } : { sessionId }
    );

    if (!cart) return res.status(404).json({ msg: "Cart not found" });

    cart.items = cart.items.filter(
      (i) =>
        !(
          i.productId.toString() === productId &&
          i.weight === weight
        )
    );

    await cart.save();

    res.json({ msg: "Removed", cart });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
}

export const updateCartQty = async (req, res) => {
  try {
    const { userId, sessionId, productId, weight, quantity } = req.body;

    const Model = userId ? UserCart : GuestCart;
    const query = userId ? { userId } : { sessionId };

    const cart = await Model.findOne(query);

    if (!cart) return res.status(404).json({ msg: "Cart not found" });

    const item = cart.items.find(
      (i) =>
        i.productId.toString() === productId &&
        i.weight === weight
    );

    if (!item)
      return res.status(404).json({ msg: "Item not found" });

    item.quantity = quantity;

    await cart.save();

    res.json({
      msg: "Updated",
      cart,
    });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};