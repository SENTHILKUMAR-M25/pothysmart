
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";

// ======================
// SESSION ID
// ======================
const getSessionId = () => {
  let id = sessionStorage.getItem("sessionId");
  if (!id) {
    id = "guest_" + Math.random().toString(36).substring(2, 10);
    sessionStorage.setItem("sessionId", id);
  }
  return id;
};

const Cart = () => {
  const [cart, setCart] = useState({ items: [], totalPrice: 0 });
  const [loading, setLoading] = useState(true);

  // ======================
  // FETCH CART
  // ======================
  const fetchCart = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/cart", {
        params: { sessionId: getSessionId() },
      });

      setCart(res.data || { items: [], totalPrice: 0 });
    } catch (err) {
      console.error("Cart fetch error:", err);
      setCart({ items: [], totalPrice: 0 });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // ======================
  // UPDATE QUANTITY
  // ======================
  const updateQty = async (item, newQty) => {
    if (newQty < 1) return;

    await axios.put("http://localhost:5000/api/cart/update", {
      sessionId: getSessionId(),
      productId: item.productId?._id,
      weight: item.weight,
      quantity: newQty,
    });

    fetchCart();
  };

  // ======================
  // REMOVE ITEM
  // ======================
const removeItem = async (item) => {
  try {
    console.log("DELETE ITEM:", item);

    await axios.delete("http://localhost:5000/api/cart/remove", {
      data: {
        sessionId: getSessionId(),
        productId: item.productId?._id,
        weight: item.weight,
      },
    });

    fetchCart();
  } catch (err) {
    console.log("DELETE ERROR:", err.response?.data || err.message);
  }
};

  // ======================
  // LOADING
  // ======================
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-green-600 font-bold">
        Loading Your Cart...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">

        {/* HEADER */}
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-black flex items-center gap-2">
            <ShoppingBag className="text-[#008a3d]" />
            My Cart
          </h1>

          <Link
            to="/"
            className="text-sm font-bold text-gray-500 hover:text-green-600 flex items-center gap-1"
          >
            <ArrowLeft size={16} /> Continue Shopping
          </Link>
        </header>

        {/* EMPTY CART */}
        {cart.items.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-3xl shadow-sm">
            <ShoppingBag size={40} className="mx-auto text-gray-300 mb-3" />
            <h2 className="text-xl font-bold">Your cart is empty</h2>
            <p className="text-gray-500 mb-5">
              Start shopping now
            </p>

            <Link
              to="/"
              className="bg-[#008a3d] text-white px-6 py-3 rounded-xl font-bold"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">

            {/* LEFT ITEMS */}
            <div className="flex-1 space-y-4">

              {cart.items.map((item, i) => {

                // ✅ FIXED PRICE LOGIC
                const price = item.price || 0;

                return (
                  <div
                    key={i}
                    className="bg-white p-4 rounded-2xl flex gap-4 items-center shadow-sm"
                  >

                    {/* IMAGE */}
                    <img
                      src={
                        item.productId?.image
                          ? `http://localhost:5000/uploads/${item.productId.image}`
                          : "https://via.placeholder.com/100"
                      }
                      className="w-20 h-20 object-contain bg-gray-50 rounded-xl"
                      alt=""
                    />

                    {/* DETAILS */}
                    <div className="flex-1">
                      <h3 className="font-bold">
                        {item.productId?.name}
                      </h3>

                      <p className="text-sm text-gray-500 uppercase">
                        {item.weight}
                      </p>

                      {/* PRICE */}
                      <div className="text-[#008a3d] font-bold text-lg">
                        ₹{price}
                      </div>

                      {/* SUBTOTAL */}
                      <div className="text-xs text-gray-400">
                        Subtotal: ₹{price * item.quantity}
                      </div>
                    </div>

                    {/* ACTIONS */}
                    <div className="flex flex-col items-end gap-2">

                      <button onClick={() => removeItem(item)}>
                        <Trash2 className="text-gray-400 hover:text-red-500" />
                      </button>

                      <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg">

                        <button
                          onClick={() =>
                            updateQty(item, item.quantity - 1)
                          }
                        >
                          <Minus size={14} />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() =>
                            updateQty(item, item.quantity + 1)
                          }
                        >
                          <Plus size={14} />
                        </button>

                      </div>
                    </div>

                  </div>
                );
              })}

            </div>

            {/* RIGHT SUMMARY */}
            <div className="lg:w-80">

              <div className="bg-white p-6 rounded-3xl shadow-sm">

                <h3 className="font-bold mb-4">Order Summary</h3>

                <div className="space-y-3">

                  <div className="flex justify-between">
                    <span>Items Total</span>
                    <span>₹{cart.totalPrice}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Delivery</span>
                    <span className="text-green-600">FREE</span>
                  </div>

                  <div className="flex justify-between font-black text-xl border-t pt-3">
                    <span>Total</span>
                    <span>₹{cart.totalPrice}</span>
                  </div>

                </div>

                <button className="w-full mt-5 bg-[#ed1c24] text-white py-3 rounded-xl font-bold">
                  Checkout
                </button>

              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default Cart;