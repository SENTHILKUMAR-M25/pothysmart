import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, LogIn, ArrowRight } from "lucide-react";
import { useUser } from "../Context/UserContext";

const Login = () => {
  const navigate = useNavigate();
  const { setUser, setToken } = useUser();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      // 🔥 STORE IN CONTEXT (NO LOCAL STORAGE)
      setUser(res.data.user);
      setToken(res.data.token);

      alert("Login success");

      navigate("/");
    } catch (err) {
      alert(err.response?.data?.msg || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#ecf9f1] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-10"
      >
        {/* HEADER */}
        <div className="text-center mb-10">
          <span className="text-[#ed1c24] font-black text-2xl italic">
            POTHYS
          </span>
          <h2 className="text-3xl font-extrabold mt-4">Welcome Back</h2>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">

          {/* EMAIL */}
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" />
            <input
              name="email"
              type="email"
              placeholder="Email"
              onChange={handleChange}
              required
              className="w-full pl-10 p-3 border rounded-xl"
            />
          </div>

          {/* PASSWORD */}
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400" />
            <input
              name="password"
              type="password"
              placeholder="Password"
              onChange={handleChange}
              required
              className="w-full pl-10 p-3 border rounded-xl"
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-[#008a3d] text-white py-3 rounded-xl flex items-center justify-center gap-2"
          >
            <LogIn size={18} />
            Login
          </button>
        </form>

        {/* REGISTER */}
        <p className="text-center mt-6 text-sm">
          Don't have account?{" "}
          <button
            onClick={() => navigate("/register")}
            className="text-[#ed1c24] font-bold"
          >
            Register <ArrowRight size={14} />
          </button>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;