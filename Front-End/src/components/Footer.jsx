import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Phone, Mail, ArrowUp } from "lucide-react";

const Footer = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/category");
        setCategories(res.data);
      } catch (err) {
        console.error("Error fetching categories for footer:", err);
      }
    };
    fetchCategories();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white border-t border-gray-100 pt-12 pb-8 px-6 mt-12 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between gap-12">
          
          {/* 1. Brand Section */}
          <div className="flex flex-col items-start">
           <img src="https://cdn.rodeodigital.com/admin/store/8d487b0e-3c45-4c29-8e2b-8f710d4db864-pothys_logo.png" alt="" />
            <div className="text-gray-700 text-sm leading-relaxed space-y-1">
              <p>407/7, G.S.T Road, Zamin Pallavaram,</p>
              <p>Chromepet,</p>
              <p>Chengalpattu,</p>
              <p>Tamil Nadu - 600044</p>
            </div>
            <div className="flex flex-wrap gap-x-2 gap-y-1 mt-6 text-[12px] text-gray-500 font-medium">
              <Link to="/privacy">Privacy Policy</Link> | 
              <Link to="/refund">Refund Policy</Link> | 
              <Link to="/shipping">Shipping Policy</Link> | 
              <Link to="/terms">Terms and Condition</Link>
            </div>
            <p className="text-[11px] text-gray-400 mt-4">
              Copyright © 2026 Pothys Mart. All Right Reserved
            </p>
          </div>

          {/* 2. Need Help Section */}
          <div>
            <h3 className="font-bold text-lg mb-6">Need Help</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="text-green-600 border-2 border-green-600 rounded-lg p-1.5">
                  <Phone size={20} strokeWidth={2.5} />
                </div>
                <span className="font-bold text-gray-800 tracking-tight">
                  7305393222 / 04443666333
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-black border-2 border-black rounded-lg p-1.5">
                  <Mail size={20} strokeWidth={2.5} />
                </div>
                <span className="text-gray-700 font-medium">
                  supermarket.chr@pothys.com
                </span>
              </div>
            </div>
          </div>

          {/* 3. Dynamic Categories Section */}
          <div className="md:col-span-2">
            <h3 className="font-bold text-lg mb-4">Categories</h3>
            <div className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-gray-700">
              {categories.map((cat, index) => (
                <React.Fragment key={cat._id}>
                  <Link 
                    to={`/category/${cat._id}`} 
                    className="hover:text-green-600 transition-colors"
                  >
                    {cat.name}
                  </Link>
                  {index < categories.length - 1 && <span className="text-gray-300">|</span>}
                </React.Fragment>
              ))}
            </div>

            {/* Links & App Section */}
            <div className="mt-10">
              <h3 className="font-bold text-lg mb-4">Links</h3>
              <div className="flex gap-4 text-sm font-medium text-gray-700">
                <Link to="/">Home</Link>
                <Link to="/deals">Deals</Link>
                <Link to="/new-arrivals">New Arrivals</Link>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="font-bold text-lg mb-4">Download Our App</h3>
              <div className="flex gap-4">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" 
                  alt="Google Play" 
                  className="h-10 cursor-pointer"
                />
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" 
                  alt="App Store" 
                  className="h-10 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <button 
          onClick={scrollToTop}
          className="absolute bottom-8 right-8 border-2 border-green-700 text-green-700 p-2 rounded-full hover:bg-green-700 hover:text-white transition-all shadow-lg"
        >
          <ArrowUp size={24} strokeWidth={3} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;