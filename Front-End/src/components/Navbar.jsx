import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  ShoppingCart,
  ChevronDown,
  MapPin,
  PhoneCall,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useUser } from "../Context/UserContext";

const Navbar = () => {
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  const { user, cartCount, logout } = useUser();

  return (
    <header className="w-full font-sans shadow-sm sticky top-0 z-50 bg-white">
      {/* TOP BAR */}
      <div className="bg-[#008a3d] text-white text-[13px] py-2 px-4 flex justify-between items-center">

        <div className="flex items-center gap-6">
          <span className="cursor-pointer hover:underline">HOME</span>

          <div className="flex items-center gap-1 border-l border-white/30 pl-4 cursor-pointer">
            <MapPin size={14} />
            <span className="font-semibold uppercase tracking-wide">
              Deliver to :{user ? user.address : "MEENAMBAKKAM - 600027"}
            </span>
            <ChevronDown size={14} />
          </div>
        </div>

        <div className="flex items-center gap-6">

          <div className="flex items-center gap-2">
            <PhoneCall size={14} />
            <span>
              Call: {user ? user.phone : "+91-7305393222"}
            </span>
          </div>

          {user ? (
            <div className="flex items-center gap-3">
              <div className="text-right">
                <Link to="/user" className="font-bold text-sm">{user.name}</Link>
              </div>

              <button
                onClick={logout}
                className="bg-red-500 text-white text-xs px-2 py-1 rounded"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login">Login</Link>
          )}

        </div>
      </div>

      {/* MAIN NAV */}
      <div className="bg-white py-4 sticky top-0 px-6 flex items-center justify-between gap-4">

        <Link to="/" className="flex flex-col items-center">
          <div className="border-2 border-[#ed1c24] rounded-md px-2 py-0.5">
            <h1 className="text-[#ed1c24] font-black text-2xl italic">
              POTHYS
            </h1>
          </div>
          <span className="text-[#ed1c24] font-bold text-lg tracking-widest">
            MART
          </span>
        </Link>

        <nav className="flex items-center gap-8 text-[15px] font-semibold text-gray-800">

          <div
            className="relative cursor-pointer flex items-center gap-1"
            onMouseEnter={() => setIsCategoryOpen(true)}
            onMouseLeave={() => setIsCategoryOpen(false)}
          >
            <span>Shop by Category</span>
            <motion.div animate={{ rotate: isCategoryOpen ? 180 : 0 }}>
              <ChevronDown size={18} />
            </motion.div>
          </div>

          <a className="text-[#008a3d] border-b-2 border-[#008a3d]">Home</a>
          <a className="hover:text-[#008a3d]">Deals</a>
          <a className="hover:text-[#008a3d]">New Arrivals</a>
        </nav>

        <div className="flex-1 max-w-2xl flex">
          <input
            type="text"
            placeholder="Search products"
            className="w-full bg-[#f1f1f1] py-3 px-4 rounded-l-md outline-none"
          />
          <button className="bg-gray-600 text-white px-4 rounded-r-md">
            <Search size={20} />
          </button>
        </div>

        <Link to="/cart" className="relative ml-4">

          <ShoppingCart size={30} className="text-black" />

          {cartCount > 0 && (
            <motion.span
              key={cartCount}
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] h-5 w-5 flex items-center justify-center rounded-full"
            >
              {cartCount}
            </motion.span>
          )}

        </Link>

      </div>
    </header>
  );
};

export default Navbar;