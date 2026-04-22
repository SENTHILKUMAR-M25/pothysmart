import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate, useParams } from "react-router-dom";

const BillPage = () => {
  const [order, setOrder] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();
  const { orderId: paramOrderId } = useParams();

  const orderId = location.state?.orderId || paramOrderId;

  // ======================
  // FETCH BILL DATA
  // ======================
  useEffect(() => {
    const fetchBill = async () => {
      try {
        if (!orderId) return;

        const token = sessionStorage.getItem("token");

        const res = await axios.get(
          `http://localhost:5000/api/order/${orderId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setOrder(res.data.order);
      } catch (err) {
        console.log("BILL ERROR:", err.response?.data || err.message);
      }
    };

    fetchBill();
  }, [orderId]);

  // ======================
  // LOADING
  // ======================
  if (!orderId) {
    return (
      <div className="h-screen flex items-center justify-center text-red-500">
        Invalid Order ID
      </div>
    );
  }

  if (!order) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading Bill...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">

      <div className="bg-white w-full max-w-3xl shadow-lg rounded-xl p-8">

        {/* HEADER */}
        <div className="text-center border-b pb-4">
          <h1 className="text-3xl font-bold text-green-700">
            POTHYS MART
          </h1>
          <p className="text-gray-500">INVOICE / BILL</p>
        </div>

        {/* ORDER INFO */}
        <div className="mt-6 grid grid-cols-2 gap-4 text-sm">

          <div>
            <h3 className="font-bold">Customer</h3>
            <p>{order.billingAddress?.name}</p>
            <p>{order.billingAddress?.email}</p>
            <p>{order.billingAddress?.phone}</p>
          </div>

          <div className="text-right">
            <h3 className="font-bold">Order Info</h3>
            <p>Order ID: {order.orderId}</p>
            <p>Status: {order.status}</p>
            <p>
              Date: {new Date(order.createdAt).toLocaleString()}
            </p>
          </div>

        </div>

        {/* ITEMS */}
        <div className="mt-6">
          <table className="w-full border text-sm">

            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">Product</th>
                <th className="p-2 border">Qty</th>
                <th className="p-2 border">Price</th>
                <th className="p-2 border">Total</th>
              </tr>
            </thead>

            <tbody>
              {order.items?.map((item, i) => (
                <tr key={i}>
                  <td className="p-2 border">{item.name}</td>
                  <td className="p-2 border text-center">
                    {item.quantity}
                  </td>
                  <td className="p-2 border">₹{item.price}</td>
                  <td className="p-2 border">
                    ₹{item.price * item.quantity}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

        {/* TOTAL */}
        <div className="mt-6 text-right">
          <h2 className="text-xl font-bold">
            Total: ₹{order.totalAmount}
          </h2>
        </div>

        {/* BUTTONS */}
        <div className="mt-6 flex justify-between">

          <button
            onClick={() => window.print()}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Print Bill
          </button>

          <button
            onClick={() => navigate("/")}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Back Home
          </button>

        </div>

      </div>
    </div>
  );
};

export default BillPage;