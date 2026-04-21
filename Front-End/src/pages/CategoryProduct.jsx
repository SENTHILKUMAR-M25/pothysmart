import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Filter, ChevronRight, Package } from "lucide-react";
// Import your custom ProductCard component
import ProductCard from "../components/ProductCard"; 

const CategoryProductPage = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const productRes = await axios.get("http://localhost:5000/api/product");
        
        const filtered = productRes.data.filter(
          (p) => p.category?._id === categoryId
        );
        setProducts(filtered);

        if (filtered.length > 0) {
          setCategoryName(filtered[0].category.name);
        }
      } catch (err) {
        console.error("Error fetching category products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [categoryId]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-pulse text-green-600 font-black text-xl">Loading Fresh Products...</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft size={20} className="text-gray-600" />
            </button>
            <h1 className="text-xl font-bold text-gray-800 capitalize">
              {categoryName || "Products"}
            </h1>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500">
            <span>Home</span> <ChevronRight size={14} /> <span className="text-green-600 font-medium">{categoryName}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Filter */}
        <div className="hidden md:block w-64 shrink-0">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
            <div className="flex items-center gap-2 mb-6 font-bold text-gray-800 border-b pb-4">
              <Filter size={18} /> Filters
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-bold text-gray-700 mb-3">Availability</h4>
                <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded accent-green-600" /> In Stock Only
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {products.length === 0 ? (
            <div className="bg-white p-20 rounded-3xl text-center shadow-sm">
              <Package size={48} className="mx-auto text-gray-300 mb-4" />
              <h3 className="text-lg font-bold text-gray-800">No products found</h3>
              <p className="text-gray-500">We couldn't find any items in this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Using your custom ProductCard component */}
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryProductPage;