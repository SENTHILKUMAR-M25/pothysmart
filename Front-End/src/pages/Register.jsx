import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Mail, Phone, MapPin, Lock, ArrowRight, Loader2 } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      password: form.password.trim(),
    };

    try {
      await axios.post(
        "http://localhost:5000/api/auth/register",
        payload,
        { headers: { "Content-Type": "application/json" } }
      );

      alert("OTP sent to your email");
      navigate("/verify", { state: { email: payload.email } });

    } catch (err) {
      alert(err.response?.data?.msg || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#ecf9f1] p-4 relative overflow-hidden">

      <div className="fixed top-[-10%] left-[-5%] w-72 h-72 bg-green-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-5%] w-72 h-72 bg-red-100/30 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 md:p-10 rounded-2xl shadow-2xl w-full max-w-md border border-white/50 relative z-10"
      >
        <div className="text-center mb-8">
          <div className="inline-block border-2 border-red-500 rounded px-3 py-1 mb-3">
            <span className="text-red-600 font-black text-xl italic tracking-tighter">POTHYS</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Create Account</h2>
          <p className="text-gray-500 text-sm">Sign up to start shopping fresh products</p>
        </div>

        <form onSubmit={handleSubmit}>

          {/* NAME */}
          <div className="relative mb-4">
            <User className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-600/20 focus:border-green-600 outline-none"
            />
          </div>

          {/* EMAIL */}
          <div className="relative mb-4">
            <Mail className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-600/20 focus:border-green-600 outline-none"
            />
          </div>

          {/* PHONE */}
          <div className="relative mb-4">
            <Phone className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
            <input
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-600/20 focus:border-green-600 outline-none"
            />
          </div>

          {/* ADDRESS */}
          <div className="relative mb-4">
            <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
            <input
              name="address"
              placeholder="Home Address"
              value={form.address}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-600/20 focus:border-green-600 outline-none"
            />
          </div>

          {/* PASSWORD */}
          <div className="relative mb-4">
            <Lock className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
            <input
              name="password"
              type="password"
              placeholder="Create Password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-600/20 focus:border-green-600 outline-none"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            className={`w-full py-4 rounded-xl font-bold text-white flex items-center justify-center gap-2 ${
              loading ? "bg-green-400" : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <>
                Register <ArrowRight size={18} />
              </>
            )}
          </motion.button>

        </form>

        <p className="mt-8 text-center text-gray-600 text-sm">
          Already have an account?{" "}
          <span
            className="text-red-500 font-bold cursor-pointer hover:underline"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;