

import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { sendMail } from "../utils/sendEmail.js";
import Order from "../models/Order.js";
// ======================
// Generate User ID
// ======================
const generateUserId = async () => {
  const count = await User.countDocuments();
  return `py-${String(count + 1).padStart(3, "0")}`;
};

// ======================
// REGISTER
// ======================
export const register = async (req, res) => {
  try {
    const { name, email, phone, address, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ msg: "User exists" });

    const hashed = await bcrypt.hash(password, 10);

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const userId = await generateUserId();

    await User.create({
      userId,
      name,
      email,
      phone,
      address,
      password: hashed,
      otp,
      otpExpiry: Date.now() + 5 * 60 * 1000,
    });

await sendMail(
  email,
  "OTP Verification",
  otpTemplate(otp)
);
const otpTemplate = (otp) => `
  <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:20px;">
    
    <div style="max-width:500px; margin:auto; background:#ffffff; border-radius:10px; padding:30px; text-align:center;">
      
      <h2 style="color:#ed1c24; margin-bottom:10px;">POTHYS MART</h2>
      
      <h3 style="margin-top:0;">Verify Your Email</h3>
      
      <p style="color:#555;">
        Use the OTP below to verify your account. This OTP is valid for 5 minutes.
      </p>

      <div style="font-size:28px; letter-spacing:5px; font-weight:bold; color:#008a3d; margin:20px 0;">
        ${otp}
      </div>

      <p style="color:#999; font-size:12px;">
        If you didn’t request this, please ignore this email.
      </p>

    </div>

  </div>
`;
    res.json({ msg: "OTP sent to email" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// ======================
// VERIFY OTP
// ======================
export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ msg: "User not found" });

    if (user.otp !== otp || user.otpExpiry < Date.now()) {
      return res.status(400).json({ msg: "Invalid or expired OTP" });
    }

    user.isVerified = true;
    user.otp = null;
    user.otpExpiry = null;

    await user.save();

await sendMail(
  email,
  "Welcome to Pothys Mart 🎉",
  welcomeTemplate(user.name)
);const welcomeTemplate = (name) => `
  <div style="font-family: Arial; background:#f4f6f8; padding:20px;">
    
    <div style="max-width:500px; margin:auto; background:#fff; padding:30px; border-radius:10px; text-align:center;">
      
      <h2 style="color:#ed1c24;">Welcome to Pothys Mart 🎉</h2>

      <p>Hello <b>${name}</b>,</p>

      <p>Your account has been successfully verified.</p>

      <p>You can now explore and shop your favorite products.</p>

      <a href="http://localhost:5173"
         style="display:inline-block; margin-top:20px; padding:10px 20px; background:#008a3d; color:#fff; text-decoration:none; border-radius:5px;">
         Start Shopping
      </a>

    </div>

  </div>
`;
    res.json({ msg: "OTP verified successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ msg: "Email and password required" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ msg: "User not found" });
    }

    if (!user.isVerified) {
      return res.status(400).json({ msg: "Please verify OTP first" });
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ msg: "JWT_SECRET not set in env" });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.json({
      msg: "Login success",
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
      },
    });

  } catch (err) {
    console.log("LOGIN ERROR:", err);
    res.status(500).json({
      msg: "Server error",
      error: err.message,
    });
  }
};

// ======================
// RESEND OTP
// ======================
export const resendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ msg: "User not found" });

    if (user.isVerified) {
      return res.status(400).json({ msg: "User already verified" });
    }

    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();

    user.otp = newOtp;
    user.otpExpiry = Date.now() + 5 * 60 * 1000;

    await user.save();

    await sendMail(email, "Resend OTP", `Your new OTP is ${newOtp}`);

    res.json({ msg: "New OTP sent" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// ======================
// GET CURRENT USER (/me)
// ======================
export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) return res.status(404).json({ msg: "User not found" });

    res.json(user);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
export const logout = async (req, res) => {
  try {
    // JWT is stateless → nothing to destroy on server
    return res.json({ msg: "Logged out successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password -otp -otpExpiry");

    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) return res.status(404).json({ msg: "User not found" });

    await User.findByIdAndDelete(id);

    res.json({ msg: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};




// ======================
// GET PROFILE (NO TOKEN)
// ======================
export const getProfile = async (req, res) => {
  try {
    const { userId } = req.query; // 👈 from frontend

    if (!userId) {
      return res.status(400).json({ msg: "User ID required" });
    }

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// ======================
// UPDATE PROFILE (NO TOKEN)
// ======================
export const updateProfile = async (req, res) => {
  try {
    const { userId, name, phone, address } = req.body;

    if (!userId) {
      return res.status(400).json({ msg: "User ID required" });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    user.name = name || user.name;
    user.phone = phone || user.phone;
    user.address = address || user.address;

    await user.save();

    res.json({ msg: "Profile updated", user });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};




export const getUserDashboard = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ msg: "User ID required" });
    }

    // ======================
    // GET USER
    // ======================
    const user = await User.findById(userId).select("-password");

    // ======================
    // GET ORDERS
    // ======================
    const orders = await Order.find({ userId })
      .sort({ createdAt: -1 });

    // ======================
    // STATS
    // ======================
    const stats = {
      total: orders.length,
      placed: orders.filter(o => o.status === "Placed").length,
      cancelled: orders.filter(o => o.status === "Cancelled").length,
    };

    res.json({
      user,
      orders,
      stats,
    });

  } catch (err) {
    console.error("Dashboard Error:", err);
    res.status(500).json({ msg: err.message });
  }
};

export const cancelOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.body;

    const order = await Order.findOne({ _id: id, userId });

    if (!order) {
      return res.status(404).json({ msg: "Order not found" });
    }

    if (order.status !== "Placed") {
      return res.status(400).json({ msg: "Cannot cancel this order" });
    }

    order.status = "Cancelled";
    await order.save();

    res.json({ msg: "Order cancelled", order });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};