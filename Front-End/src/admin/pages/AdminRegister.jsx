import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, Mail, Lock, User, ArrowRight, Loader2, Briefcase } from "lucide-react";

const AdminRegister = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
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
      password: form.password.trim(),
    };

    try {
      const res = await axios.post(
        "http://localhost:5000/api/admin/register",
        payload
      );

      alert(`Admin Registered!\nID: ${res.data.adminId}`);
      navigate("/admin/login");
    } catch (err) {
      alert(err.response?.data?.msg || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-50 relative overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 md:p-12 rounded-xl shadow-2xl w-full max-w-md relative z-10 border border-slate-100"
      >

        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-red-50 p-3 rounded-xl border border-red-100">
              <Briefcase size={32} className="text-red-600" />
            </div>
          </div>
          <h2 className="text-2xl font-black text-slate-800">Admin Portal</h2>
          <p className="text-slate-500 text-sm">Create an administrator account</p>
        </div>

        <form onSubmit={handleSubmit}>

          {/* NAME */}
          <div className="relative mb-4">
            <div className="absolute left-3 top-3.5 text-slate-400">
              <User size={18} />
            </div>
            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none"
            />
          </div>

          {/* EMAIL */}
          <div className="relative mb-4">
            <div className="absolute left-3 top-3.5 text-slate-400">
              <Mail size={18} />
            </div>
            <input
              name="email"
              type="email"
              placeholder="Work Email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none"
            />
          </div>

          {/* PASSWORD */}
          <div className="relative mb-4">
            <div className="absolute left-3 top-3.5 text-slate-400">
              <Lock size={18} />
            </div>
            <input
              name="password"
              type="password"
              placeholder="Secure Password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none"
            />
          </div>

          {/* WARNING BOX */}
          <div className="bg-amber-50 border border-amber-100 p-3 rounded-lg mb-6 flex gap-3">
            <ShieldCheck size={20} className="text-amber-600 shrink-0" />
            <p className="text-[11px] text-amber-800">
              You will have access to sensitive store data.
            </p>
          </div>

          {/* BUTTON */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            disabled={loading}
            className={`w-full py-4 rounded-lg font-bold text-white flex items-center justify-center gap-2 ${
              loading ? "bg-slate-400" : "bg-red-600 hover:bg-red-700"
            }`}
          >
            {loading ? <Loader2 className="animate-spin" /> : <>Register <ArrowRight size={18} /></>}
          </motion.button>

        </form>

        {/* LOGIN LINK */}
        <div className="mt-6 text-center">
          <button onClick={() => navigate("/admin/login")} className="text-red-600 font-bold">
            Login
          </button>
        </div>

      </motion.div>
    </div>
  );
};

export default AdminRegister;