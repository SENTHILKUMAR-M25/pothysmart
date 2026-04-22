// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";
// import { Mail, Lock, LogIn, Loader2, LayoutDashboard, ShieldAlert } from "lucide-react";

// const AdminLogin = () => {
//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(false);
//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/admin/login",
//         form
//       );

//       alert("Access Granted: Welcome to Admin Dashboard");
//       sessionStorage.setItem("admin", JSON.stringify(res.data.admin));
//       navigate("/admin");
//     } catch (err) {
//       alert(err.response?.data?.msg || "Authentication failed. Please check credentials.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
//       {/* Structural Grid Background for Admin Identity */}
//       <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
//         <div className="absolute inset-0" style={{ 
//           backgroundImage: `radial-gradient(#000 1px, transparent 1px)`, 
//           backgroundSize: '30px 30px' 
//         }} />
//       </div>

//       <motion.div 
//         initial={{ opacity: 0, scale: 0.98 }}
//         animate={{ opacity: 1, scale: 1 }}
//         className="max-w-md w-full bg-white rounded-xl shadow-2xl p-10 relative z-10 border border-slate-200"
//       >
//         {/* Header Section */}
//         <div className="text-center mb-10">
//           <div className="flex justify-center mb-4">
//             <div className="bg-red-600 p-3 rounded-lg shadow-lg shadow-red-200">
//               <LayoutDashboard size={28} className="text-white" />
//             </div>
//           </div>
//           <h2 className="text-2xl font-black text-slate-800 tracking-tight">Admin Sign In</h2>
//           <p className="text-slate-500 text-sm mt-1">Authorized Personnel Only</p>
//         </div>

//         <form onSubmit={handleLogin} className="space-y-5">
//           {/* Email Input Tag */}
//           <div className="relative group">
//             <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-red-600 transition-colors">
//               <Mail size={18} />
//             </div>
//             <input
//               name="email"
//               type="email"
//               placeholder="Administrator Email"
//               onChange={handleChange}
//               required
//               className="block w-full pl-11 pr-4 py-3.5 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-600 transition-all font-medium text-slate-700"
//             />
//           </div>

//           {/* Password Input Tag */}
//           <div className="relative group">
//             <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-red-600 transition-colors">
//               <Lock size={18} />
//             </div>
//             <input
//               name="password"
//               type="password"
//               placeholder="Password"
//               onChange={handleChange}
//               required
//               className="block w-full pl-11 pr-4 py-3.5 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-600 transition-all font-medium text-slate-700"
//             />
//           </div>

//           {/* Security Notice */}
//           <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium px-1">
//             <ShieldAlert size={14} className="text-amber-500" />
//             <span>Encrypted login session</span>
//           </div>

//           {/* Submit Button */}
//           <motion.button
//             whileHover={{ scale: 1.01 }}
//             whileTap={{ scale: 0.99 }}
//             disabled={loading}
//             type="submit"
//             className={`w-full py-4 rounded-lg font-bold text-white shadow-lg flex items-center justify-center gap-2 transition-all mt-6 ${
//               loading 
//                 ? "bg-slate-400 cursor-not-allowed" 
//                 : "bg-red-600 hover:bg-red-700 shadow-red-900/20"
//             }`}
//           >
//             {loading ? (
//               <Loader2 className="animate-spin" size={20} />
//             ) : (
//               <>
//                 <LogIn size={20} />
//                 Access Dashboard
//               </>
//             )}
//           </motion.button>
//         </form>

//         {/* Footer */}
//         <div className="mt-10 pt-6 border-t border-slate-100 text-center">
//           <p className="text-xs text-slate-400 tracking-wide uppercase font-semibold">
//             Pothys Mart Management System
//           </p>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// export default AdminLogin;



import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  LogIn,
  Loader2,
  LayoutDashboard,
  ShieldAlert,
} from "lucide-react";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // ======================
  // 🔥 ADMIN LOGIN
  // ======================
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/admin/login",
        form
      );

      const { admin, token } = res.data;

      // ✅ SAVE TOKEN (IMPORTANT)
      sessionStorage.setItem("token", token);

      // ✅ SAVE ADMIN DATA
      sessionStorage.setItem("admin", JSON.stringify(admin));

      alert("✅ Access Granted: Welcome Admin");

      navigate("/admin");
    } catch (err) {
      console.error("ADMIN LOGIN ERROR:", err);

      alert(
        err.response?.data?.msg ||
          "❌ Authentication failed. Check credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
      
      {/* Background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white rounded-xl shadow-2xl p-10 border"
      >
        {/* HEADER */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <div className="bg-red-600 p-3 rounded-lg">
              <LayoutDashboard size={28} className="text-white" />
            </div>
          </div>

          <h2 className="text-2xl font-black">Admin Sign In</h2>
          <p className="text-gray-500 text-sm">
            Authorized Personnel Only
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          
          {/* EMAIL */}
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" />
            <input
              name="email"
              type="email"
              placeholder="Admin Email"
              onChange={handleChange}
              required
              className="w-full pl-10 p-3 border rounded-lg"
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
              className="w-full pl-10 p-3 border rounded-lg"
            />
          </div>

          {/* SECURITY */}
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <ShieldAlert size={14} className="text-yellow-500" />
            Encrypted login session
          </div>

          {/* BUTTON */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            className={`w-full py-3 rounded-lg text-white flex justify-center gap-2 ${
              loading
                ? "bg-gray-400"
                : "bg-red-600 hover:bg-red-700"
            }`}
          >
            {loading ? (
              <Loader2 className="animate-spin" />
            ) : (
              <>
                <LogIn size={18} />
                Access Dashboard
              </>
            )}
          </motion.button>
        </form>

        {/* FOOTER */}
        <p className="text-center text-xs text-gray-400 mt-6">
          Pothys Mart Management System
        </p>
      </motion.div>
    </div>
  );
};

export default AdminLogin;