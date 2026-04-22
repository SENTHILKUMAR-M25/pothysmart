import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowLeft,
  ChevronRight,
  ShoppingBasket
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState({ items: [], totalPrice: 0 });
  const [loading, setLoading] = useState(true);

  const getSessionId = () => {
    let id = sessionStorage.getItem("sessionId");
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem("sessionId", id);
    }
    return id;
  };

  const fetchCart = async () => {
    try {
      setLoading(true);
      const token = sessionStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/cart", {
        params: { sessionId: getSessionId() },
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      setCart(res.data || { items: [], totalPrice: 0 });
    } catch (err) {
      console.error("Cart fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const removeItem = async (item) => {
    try {
      const token = sessionStorage.getItem("token");
      await axios.delete("http://localhost:5000/api/cart/remove", {
        params: {
          productId: item.productId?._id,
          weight: item.weight,
          sessionId: getSessionId(),
        },
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      fetchCart();
    } catch (err) {
      console.error("Remove error:", err);
    }
  };

  const updateQty = async (item, newQty) => {
    if (newQty < 1) return;
    try {
      const token = sessionStorage.getItem("token");
      await axios.put(
        "http://localhost:5000/api/cart/update",
        {
          productId: item.productId?._id,
          weight: item.weight,
          quantity: newQty,
          sessionId: getSessionId(),
        },
        { headers: token ? { Authorization: `Bearer ${token}` } : {} }
      );
      fetchCart();
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  const handleCheckout = () => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      sessionStorage.setItem("redirectAfterLogin", "checkout");
      alert ("Please login first")
      navigate("/login");
      return;
    }
    navigate("/checkout");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <div className="w-12 h-12 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mb-4"></div>
        <p className="text-gray-600 font-medium animate-pulse">Preparing your cart...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] py-12 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <Link to="/" className="text-sm font-medium text-green-600 flex items-center gap-2 hover:gap-3 transition-all mb-2">
              <ArrowLeft size={16} /> Back to Shop
            </Link>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
              Your Cart <span className="text-lg font-normal text-gray-400">({cart.items.length} items)</span>
            </h1>
          </div>
        </div>

        {cart.items.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-3xl p-16 text-center shadow-sm">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBasket size={48} className="text-gray-300" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is feeling light</h2>
            <p className="text-gray-500 mb-8 max-w-xs mx-auto">Looks like you hasn't added anything to your cart yet.</p>
            <Link to="/" className="inline-flex items-center justify-center px-8 py-3 bg-green-600 text-white font-bold rounded-full hover:bg-green-700 transition-colors shadow-lg shadow-green-100">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* ITEMS LIST */}
            <div className="lg:col-span-2 space-y-4">
              {cart.items.map((item, i) => (
                <div key={i} className="group bg-white border border-gray-100 p-5 flex gap-6 rounded-2xl transition-all hover:shadow-md">
                  <div className="w-24 h-24 bg-gray-50 rounded-xl flex-shrink-0 overflow-hidden p-2">
                    <img
                      src={`http://localhost:5000/uploads/${item.productId?.image}`}
                      alt={item.productId?.name}
                      className="w-full h-full object-contain mix-blend-multiply transition-transform group-hover:scale-110"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-gray-900 text-lg leading-tight">{item.productId?.name}</h3>
                        <button 
                          onClick={() => removeItem(item)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-1"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                      <p className="text-gray-500 text-sm font-medium mt-1">{item.weight}</p>
                    </div>

                    <div className="flex justify-between items-center mt-4">
                      <p className="text-xl font-black text-gray-900">₹{item.price}</p>
                      
                      <div className="flex items-center bg-gray-100 rounded-lg p-1">
                        <button 
                          onClick={() => updateQty(item, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white transition-all text-gray-600 hover:shadow-sm disabled:opacity-50"
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-10 text-center font-bold text-gray-800">{item.quantity}</span>
                        <button 
                          onClick={() => updateQty(item, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white transition-all text-gray-600 hover:shadow-sm"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* SUMMARY SIDEBAR */}
            <div className="lg:col-span-1">
              <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-sm sticky top-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal</span>
                    <span>₹{cart.totalPrice}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Delivery</span>
                    <span className="text-green-600 font-medium">Free</span>
                  </div>
                  <div className="pt-4 border-t border-gray-100 flex justify-between items-end">
                    <span className="font-bold text-gray-900">Total Amount</span>
                    <span className="text-2xl font-black text-green-600">₹{cart.totalPrice}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-black transition-all active:scale-[0.98] shadow-xl shadow-gray-200"
                >
                  Proceed to Checkout <ChevronRight size={18} />
                </button>
                
                <p className="text-center text-xs text-gray-400 mt-4">
                  Secure Checkout Powered by Stripe
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;