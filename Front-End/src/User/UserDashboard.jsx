import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

const UserDashboard = () => {
  const [data, setData] = useState({ user: {}, stats: {}, orders: [] });
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(sessionStorage.getItem("user"));

  const fetchDashboard = useCallback(async () => {
    try {
      if (!user?._id) return;
      const res = await axios.get(
        `http://localhost:5000/api/auth/user-dashboard?userId=${user._id}`
      );
      setData(res.data);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
    } finally {
      setLoading(false);
    }
  }, [user?._id]);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const handleCancel = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;
    try {
      await axios.put(`http://localhost:5000/api/auth/cancel/${id}`, {
        userId: user._id,
      });
      alert("Order cancelled successfully");
      fetchDashboard();
    } catch (err) {
      alert("Cancel failed. Please try again.");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Placed": return "bg-blue-100 text-blue-700 border-blue-200";
      case "Cancelled": return "bg-red-100 text-red-700 border-red-200";
      case "Delivered": return "bg-green-100 text-green-700 border-green-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  if (loading) return <div className="p-10 text-center animate-pulse text-gray-500">Loading Dashboard...</div>;

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-8 bg-gray-50 min-h-screen">
      
      {/* HEADER SECTION */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Welcome back, {data.user?.name}!</h1>
          <p className="text-gray-500">Manage your profile and track your recent activity.</p>
        </div>
        <div className="flex items-center gap-3 bg-white p-3 rounded-2xl shadow-sm border border-gray-100">
           <div className="h-10 w-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
             {data.user?.name?.charAt(0)}
           </div>
           <div>
             <p className="text-sm font-semibold text-gray-800">{data.user?.email}</p>
             <p className="text-xs text-gray-400">{data.user?.phone || "No phone added"}</p>
           </div>
        </div>
      </header>

      {/* STATS GRID */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { label: "Total Orders", value: data.stats?.total, color: "text-blue-600", bg: "bg-white" },
          { label: "Placed", value: data.stats?.placed, color: "text-emerald-600", bg: "bg-white" },
          { label: "Cancelled", value: data.stats?.cancelled, color: "text-rose-600", bg: "bg-white" },
        ].map((stat, i) => (
          <div key={i} className={`${stat.bg} p-6 rounded-2xl shadow-sm border border-gray-100 transition-transform hover:scale-[1.02]`}>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.label}</p>
            <p className={`text-4xl font-black mt-2 ${stat.color}`}>{stat.value || 0}</p>
          </div>
        ))}
      </section>

      {/* RECENT ORDERS TABLE */}
      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">Recent Orders</h2>
          <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-800">View All</button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-xs uppercase font-semibold">
                <th className="px-6 py-4">Order Details</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.orders?.length > 0 ? (
                data.orders.slice(0, 5).map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-bold text-gray-800">#{order.orderId}</p>
                      <p className="text-sm text-gray-500 font-medium">₹{order.totalAmount.toLocaleString()}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {order.status === "Placed" && (
                        <button
                          onClick={() => handleCancel(order._id)}
                          className="px-4 py-2 text-sm font-bold text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        >
                          Cancel Order
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="px-6 py-10 text-center text-gray-400">No orders found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default UserDashboard;