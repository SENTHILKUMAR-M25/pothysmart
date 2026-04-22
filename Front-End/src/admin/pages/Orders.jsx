// AdminOrders.jsx
import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { Trash2, Package, RefreshCw, ChevronDown } from "lucide-react";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = sessionStorage.getItem("token");

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/order/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(res.data);
    } catch (err) {
      console.error("Fetch error:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await axios.put(
        `http://localhost:5000/api/order/update-status/${orderId}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchOrders(); // Refresh to show updated data
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Permanently delete this order record?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/order/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchOrders();
    } catch (err) {
      alert("Failed to delete");
    }
  };

  const statusStyles = {
    Placed: "bg-blue-50 text-blue-700 border-blue-200",
    Cancelled: "bg-red-50 text-red-700 border-red-200",
    Delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Shipped: "bg-amber-50 text-amber-700 border-amber-200",
  };

  return (
    <div className="p-4 md:p-8 min-h-screen bg-gray-50 text-gray-800">
      {/* HEADER */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-extrabold flex items-center gap-3">
            <Package className="text-indigo-600" /> Order Management
          </h2>
          <p className="text-gray-500 mt-1">Review, update, and manage customer orders.</p>
        </div>
        <button 
          onClick={fetchOrders}
          className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200 hover:bg-gray-50 transition-all font-medium"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh Data
        </button>
      </div>

      {/* TABLE CONTAINER */}
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50/50 border-b border-gray-100">
              <tr className="text-gray-500 text-xs uppercase tracking-wider font-semibold">
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
                <th className="p-4">Date</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-50">
              {loading ? (
                 <tr><td colSpan="6" className="p-10 text-center text-gray-400">Loading orders...</td></tr>
              ) : orders.length === 0 ? (
                <tr><td colSpan="6" className="p-10 text-center text-gray-400">No orders found in the database.</td></tr>
              ) : (
                orders.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="p-4 font-mono text-sm text-gray-600">
                      #{order.orderId}
                    </td>
                    
                    <td className="p-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-900">{order.userId?.name || "Guest"}</span>
                        <span className="text-xs text-gray-500">{order.userId?.email || "No email"}</span>
                      </div>
                    </td>

                    <td className="p-4">
                      <span className="text-indigo-600 font-bold">₹{order.totalAmount.toLocaleString()}</span>
                    </td>

                    <td className="p-4">
                      <div className="relative inline-block text-left">
                        <select
                          value={order.status}
                          onChange={(e) => handleUpdateStatus(order._id, e.target.value)}
                          className={`appearance-none pl-3 pr-8 py-1 rounded-full text-xs font-bold border transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 ${statusStyles[order.status] || "bg-gray-100 border-gray-200"}`}
                        >
                          <option value="Placed">Placed</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                        <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none opacity-60" />
                      </div>
                    </td>

                    <td className="p-4 text-sm text-gray-600">
                      {new Date(order.createdAt).toLocaleDateString('en-GB', {
                        day: '2-digit', month: 'short', year: 'numeric'
                      })}
                    </td>

                    <td className="p-4 text-center">
                      <button
                        onClick={() => handleDelete(order._id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                        title="Delete Order"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;