import React, { useState, useEffect } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, Loader2, ArrowLeft, RefreshCw } from "lucide-react";

const VerifyOtp = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);

    const email = location.state?.email;

    // ✅ Redirection logic maintained
    useEffect(() => {
        if (!email) {
            navigate("/register");
        }
    }, [email, navigate]);

    const handleVerify = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await axios.post("http://localhost:5000/api/auth/verify-otp", {
                email,
                otp: otp.trim(),
            });

            alert("Verified successfully");
            navigate("/login");
        } catch (err) {
            alert(err.response?.data?.msg || "Invalid OTP");
        } finally {
            setLoading(false);
        }
    };
    const handleResend = async () => {
        try {
            await axios.post("http://localhost:5000/api/auth/resend-otp", {
                email,
            });

            alert("New OTP sent!");
        } catch (err) {
            alert(err.response?.data?.msg || "Error sending OTP");
        }
    };
    return (
        <div className="min-h-screen bg-[#ecf9f1] flex items-center justify-center p-6 relative overflow-hidden">
            {/* Brand Background Elements */}
            <div className="fixed top-[-10%] right-[-5%] w-80 h-80 bg-green-200/40 rounded-full blur-3xl pointer-events-none" />
            <div className="fixed bottom-[-10%] left-[-5%] w-80 h-80 bg-red-100/40 rounded-full blur-3xl pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 md:p-12 relative z-10 text-center border border-white/50"
            >
                {/* Security Icon Header */}
                <div className="flex justify-center mb-6">
                    <motion.div
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ repeat: Infinity, duration: 3 }}
                        className="bg-[#ecf9f1] p-5 rounded-full"
                    >
                        <ShieldCheck size={40} className="text-[#008a3d]" />
                    </motion.div>
                </div>

                <h2 className="text-2xl font-black text-gray-800 mb-2">Verify OTP</h2>
                <p className="text-gray-500 text-sm mb-8 px-2">
                    We have sent a 6-digit code to <br />
                    <span className="font-bold text-[#008a3d]">{email}</span>
                </p>

                <form onSubmit={handleVerify} className="space-y-6">
                    <div className="relative">
                        <input
                            type="text"
                            maxLength="6"
                            placeholder="· · · · · ·"
                            value={otp}
                            // ✅ Your numeric-only logic maintained
                            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                            className="w-full text-center text-3xl font-bold tracking-[0.4em] py-5 border-2 border-gray-100 rounded-2xl bg-gray-50 focus:bg-white focus:border-[#008a3d] focus:outline-none focus:ring-4 focus:ring-[#008a3d]/10 transition-all placeholder:text-gray-300"
                            required
                            autoFocus
                        />
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={loading || otp.length < 4}
                        type="submit"
                        className={`w-full py-4 rounded-2xl font-bold text-white shadow-lg flex items-center justify-center gap-2 transition-all ${loading || otp.length < 4
                                ? "bg-gray-300 cursor-not-allowed shadow-none"
                                : "bg-[#008a3d] hover:bg-[#006b2f] shadow-green-900/20"
                            }`}
                    >
                        {loading ? (
                            <Loader2 className="animate-spin" size={20} />
                        ) : (
                            "Verify Account"
                        )}
                    </motion.button>
                </form>

                <div className="mt-8 pt-6 border-t border-gray-50 flex flex-col items-center gap-4">
                    <button
                        type="button"
                        onClick={handleResend}
                        className="text-[#008a3d] font-bold text-sm flex items-center gap-2 hover:opacity-70"
                    >
                        <RefreshCw size={16} /> Resend OTP
                    </button>

                    <button
                        onClick={() => navigate("/register")}
                        className="text-gray-400 text-xs flex items-center gap-1 hover:text-gray-600 transition-colors"
                    >
                        <ArrowLeft size={14} /> Back to Registration
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default VerifyOtp;