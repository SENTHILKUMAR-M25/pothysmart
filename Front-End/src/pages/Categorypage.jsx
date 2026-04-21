import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const ShopByCategory = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/category");
        setCategories(res.data);
      } catch (err) {
        console.error("Error fetching categories:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  if (loading) return <div className="text-center py-10">Loading Categories...</div>;

  return (
    <section className=" z-10 py-12 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10 tracking-tight">
          Shop By Category
        </h2>

        {/* Category Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6 bg-mauve-500/10 p-10">
          {categories.map((category) => (
            <motion.div
              key={category._id}
              whileHover={{ y: -5 }}
              onClick={() => navigate(`/category/${category._id}`)}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer flex flex-col items-center p-4 transition-shadow hover:shadow-md"
            >
              {/* Image Container */}
              <div className="w-full aspect-square mb-4 overflow-hidden rounded-lg bg-gray-50 flex items-center justify-center">
                <img
                  src={`http://localhost:5000/uploads/${category.image}`}
                  alt={category.name}
                  className="w-full h-full object-contain p-2"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/150?text=No+Image";
                  }}
                />
              </div>

              {/* Category Name */}
              <h3 className="text-center text-sm md:text-base font-semibold text-gray-700 leading-tight">
                {category.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopByCategory;