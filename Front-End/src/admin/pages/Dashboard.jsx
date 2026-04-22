import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
  });

  const [productData, setProductData] = useState([]);
  const [orderData, setOrderData] = useState([]);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/dashboard");

      setStats({
        totalUsers: res.data.totalUsers,
        totalProducts: res.data.totalProducts,
        totalOrders: res.data.totalOrders,
      });

      // ✅ FIXED (no [object Object])
      setProductData(res.data.productData);
      setOrderData(res.data.orderData);

    } catch (err) {
      console.error("Dashboard error:", err);
    }
  };

  const COLORS = ["#3b82f6", "#ef4444", "#22c55e", "#f59e0b"];

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-6">

      {/* ====================== */}
      {/* STATS CARDS */}
      {/* ====================== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h3 className="text-gray-500">Users</h3>
          <p className="text-3xl font-bold text-blue-600">
            {stats.totalUsers}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h3 className="text-gray-500">Products</h3>
          <p className="text-3xl font-bold text-green-600">
            {stats.totalProducts}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h3 className="text-gray-500">Orders</h3>
          <p className="text-3xl font-bold text-purple-600">
            {stats.totalOrders}
          </p>
        </div>

      </div>

      {/* ====================== */}
      {/* CHARTS */}
      {/* ====================== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* PRODUCT PIE */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-bold mb-4">Products by Category</h2>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={productData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
              >
                {productData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* ORDER PIE */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-bold mb-4">Orders Status</h2>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={orderData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
              >
                {orderData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;