import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [sameAsBilling, setSameAsBilling] = useState(false);

  const [shipping, setShipping] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
  });

  // ======================
  // GET USER
  // ======================
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = sessionStorage.getItem("token");

        if (!token) {
          sessionStorage.setItem("redirectAfterLogin", "/checkout");
          navigate("/login");
          return;
        }

        const res = await axios.get("http://localhost:5000/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setUser(res.data);

        // default fill
        setShipping({
          name: res.data.name,
          phone: res.data.phone,
          email: res.data.email,
          address: res.data.address?.line1 || "",
        });

      } catch (err) {
        sessionStorage.setItem("redirectAfterLogin", "/checkout");
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  // ======================
  // CHECKBOX LOGIC (FIXED)
  // ======================
  const handleSameAsBilling = (checked) => {
    setSameAsBilling(checked);

    if (checked && user) {
      // COPY billing → shipping
      setShipping({
        name: "",
        phone: "",
        email: "",
        address: "",
      });
    } else {
      // CLEAR shipping
      setShipping({
        name: user.name,
        phone: user.phone,
        email: user.email,
        address: user.address?.line1 || "",
        
      });
    }
  };


const handlePlaceOrder = async () => {
  try {
    const token = sessionStorage.getItem("token");

    const res = await axios.post(
      "http://localhost:5000/api/order/place",
      { shippingAddress: user.address },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );


    alert("Order placed successfully");

    navigate(`/`); // ✅ NOW CORRECT

  } catch (err) {
    alert(err.response?.data?.msg || "Order failed");
  }
};

  // ======================
  // LOADING
  // ======================
  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading Checkout...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">

      <h1 className="text-2xl font-bold mb-6">Checkout</h1>

      {/* BILLING */}
      <div className="bg-gray-100 p-4 rounded mb-6">
        <h2 className="font-bold mb-2">Billing Address</h2>
        <p>{user.name}</p>
        <p>{user.phone}</p>
        <p>{user.email}</p>
        <p>{user.address}</p>
      </div>

      {/* CHECKBOX */}
      <label className="flex items-center gap-2 mb-4">
        <input
          type="checkbox"
          checked={sameAsBilling}
          onChange={(e) => handleSameAsBilling(e.target.checked)}
        />
        Shipping same as billing
      </label>

      {/* SHIPPING */}
      <div className="space-y-3 border p-4 rounded">
        <h2 className="font-semibold">Shipping Address</h2>

        <input
          placeholder="Name"
          value={shipping.name}
          onChange={(e) =>
            setShipping({ ...shipping, name: e.target.value })
          }
          className="border p-2 w-full rounded"
        />

        <input
          placeholder="Phone"
          value={shipping.phone}
          onChange={(e) =>
            setShipping({ ...shipping, phone: e.target.value })
          }
          className="border p-2 w-full rounded"
        />

        <input
          placeholder="Email"
          value={shipping.email}
          onChange={(e) =>
            setShipping({ ...shipping, email: e.target.value })
          }
          className="border p-2 w-full rounded"
        />

        <textarea
          placeholder="Address"
          value={shipping.address}
          onChange={(e) =>
            setShipping({ ...shipping, address: e.target.value })
          }
          className="border p-2 w-full rounded"
        />
      </div>

      {/* BUTTON */}
      <button
        onClick={handlePlaceOrder}
        className="mt-6 bg-green-600 text-white px-6 py-3 rounded w-full font-bold"
      >
        Place Order
      </button>

    </div>
  );
};

export default Checkout;




