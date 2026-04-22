import React, { useState, useEffect } from "react";
import axios from "axios";
import { ChevronDown, ShoppingCart } from "lucide-react";

const ProductCard = ({ product }) => {
  const variants =
    product?.variants?.length > 0
      ? product.variants
      : [
          {
            _id: product?._id,
            weight: product?.weight || "Default",
            currentPrice: product?.currentPrice || 0,
            marketPrice: product?.marketPrice || 0,
          },
        ];

  const [selectedVariant, setSelectedVariant] = useState(variants[0]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setSelectedVariant(variants[0]);
  }, [product]);

  const handleWeightChange = (e) => {
    const variant = variants.find((v) => v.weight === e.target.value);
    if (variant) setSelectedVariant(variant);
  };

  // =========================
  // SESSION ID (SAFE FIX)
  // =========================
  const getSessionId = () => {
    let sessionId = sessionStorage.getItem("sessionId");

    if (!sessionId) {
      sessionId = crypto.randomUUID();
      sessionStorage.setItem("sessionId", sessionId);
    }

    return sessionId;
  };

  // =========================
  // DISCOUNT
  // =========================
  const discount =
    selectedVariant.marketPrice > selectedVariant.currentPrice
      ? Math.round(
          ((selectedVariant.marketPrice -
            selectedVariant.currentPrice) /
            selectedVariant.marketPrice) *
            100
        )
      : 0;

  // =========================
  // ADD TO CART (FIXED 400 ERROR)
  // =========================


const addToCart = async () => {
  try {
    setLoading(true);

    const token = sessionStorage.getItem("token");

    let sessionId = sessionStorage.getItem("sessionId");

    if (!sessionId) {
      sessionId = crypto.randomUUID();
      sessionStorage.setItem("sessionId", sessionId);
    }

    const payload = {
      productId: product?._id,
      weight: selectedVariant?.weight,
      quantity: 1,
    };

    const config = {
      headers: {},
    };

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      payload.sessionId = sessionId;
    }

    await axios.post(
      "http://localhost:5000/api/cart/add",
      payload,
      config
    );

    alert("Added to cart");

  } catch (err) {
    console.log(err.response?.data);
    alert(err.response?.data?.msg || "Cart failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="w-full max-w-70 bg-white rounded-2xl shadow-sm border p-4 flex flex-col">

      {/* IMAGE */}
      <div className="h-40 flex items-center justify-center relative">
        <img
          src={`http://localhost:5000/uploads/${product.image}`}
          alt={product.name}
          className="max-h-full max-w-full object-contain"
        />

        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
            {discount}% OFF
          </span>
        )}
      </div>

      {/* NAME */}
      <h3 className="font-bold mt-2">{product.name}</h3>

      {/* VARIANT */}
      <div className="relative my-3">
        <select
          value={selectedVariant.weight}
          onChange={handleWeightChange}
          className="w-full bg-gray-50 border rounded-lg p-2 text-sm font-bold"
        >
          {variants.map((v, i) => (
            <option key={i} value={v.weight}>
              {v.weight}
            </option>
          ))}
        </select>

      </div>

      {/* PRICE */}
      <div>
        <span className="text-green-700 font-black text-lg">
          ₹{selectedVariant.currentPrice}
        </span>

        <span className="text-xs line-through text-gray-400 ml-2">
          ₹{selectedVariant.marketPrice}
        </span>
      </div>

      {/* BUTTON */}
      <button
        onClick={addToCart}
        disabled={loading}
        className="mt-3 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg flex items-center justify-center gap-2"
      >
        <ShoppingCart size={16} />
        {loading ? "Adding..." : "Add to Cart"}
      </button>
    </div>
  );
};

export default ProductCard;