import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, Users, ShoppingCart, LogOut } from "lucide-react";

const Sidebar = () => {
    const navigate = useNavigate();

    const linkClass = ({ isActive }) =>
        `flex items-center gap-3 p-3 rounded-lg ${isActive ? "bg-green-600 text-white" : "text-gray-700 hover:bg-gray-200"
        }`;

    // 🔥 Logout function
    const handleLogout = () => {
        sessionStorage.removeItem("admin"); // clear admin session
        navigate("/admin/login"); // redirect to login
    };

    return (
        <div className="w-64 bg-white shadow-lg p-4 flex flex-col min-h-screen">

            <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

            <nav className="space-y-2 flex-1">
                <NavLink to="/admin" end className={linkClass}>
                    <LayoutDashboard size={18} /> Dashboard
                </NavLink>
                <NavLink to="/admin/category" className={linkClass}>
                    <Users size={18} /> Category
                </NavLink>
                <NavLink to="/admin/product" className={linkClass}>
                    <Users size={18} /> Product
                </NavLink>
                <NavLink to="/admin/users" className={linkClass}>
                    <Users size={18} /> Users
                </NavLink>
                <NavLink to="/admin/orders" className={linkClass}>
                    <ShoppingCart size={18} /> Orders
                </NavLink>
            </nav>

            {/* 🔴 Logout Button */}
            <button
                onClick={handleLogout}
                className="flex items-center gap-3 p-3 mt-6 rounded-lg text-red-600 hover:bg-red-50"
            >
                <LogOut size={18} /> Logout
            </button>

        </div>
    );
};

export default Sidebar;