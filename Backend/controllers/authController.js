// // controllers/authController.js
// import User from "../models/User.js";
// import bcrypt from "bcryptjs";
// import { sendMail } from "../utils/sendEmail.js";

// // Generate ID
// const generateUserId = async () => {
//   const count = await User.countDocuments();
//   return `py-${String(count + 1).padStart(3, "0")}`;
// };

// // REGISTER
// export const register = async (req, res) => {
//   const { name, email, phone, address, password } = req.body;

//   const existing = await User.findOne({ email });
//   if (existing) return res.status(400).json({ msg: "User exists" });

//   const hashed = await bcrypt.hash(password, 10);
//   const otp = Math.floor(100000 + Math.random() * 900000).toString();

//   const userId = await generateUserId();

//   const user = await User.create({
//     userId,
//     name,
//     email,
//     phone,
//     address,
//     password: hashed,
//     otp,
//     otpExpiry: Date.now() + 5 * 60 * 1000
//   });

//   await sendMail(email, "OTP Verification", `Your OTP is ${otp}`);

//   res.json({ msg: "OTP sent to email" });
// };

// export const verifyOtp = async (req, res) => {
//   const { email, otp } = req.body;

//   const user = await User.findOne({ email });

//   if (!user) return res.status(404).json({ msg: "User not found" });

//   if (user.otp !== otp || user.otpExpiry < Date.now()) {
//     return res.status(400).json({ msg: "Invalid or expired OTP" });
//   }

//   user.isVerified = true;
//   user.otp = null;
//   user.otpExpiry = null;

//   await user.save();

//   await sendMail(email, "Welcome 🎉", "Your account is verified!");

//   res.json({ msg: "OTP verified, redirect to login" });
// };

// export const login = async (req, res) => {
//   const { email, password } = req.body;

//   const user = await User.findOne({ email });

//   if (!user || !user.isVerified)
//     return res.status(400).json({ msg: "Not verified" });

//   const match = await bcrypt.compare(password, user.password);

//   if (!match) return res.status(400).json({ msg: "Invalid credentials" });

//   res.json({ msg: "Login success", user });
// };

// // controllers/authController.js

// export const resendOtp = async (req, res) => {
//   const { email } = req.body;

//   try {
//     const user = await User.findOne({ email });

//     if (!user) {
//       return res.status(404).json({ msg: "User not found" });
//     }

//     if (user.isVerified) {
//       return res.status(400).json({ msg: "User already verified" });
//     }

//     // 🔥 Generate new OTP
//     const newOtp = Math.floor(100000 + Math.random() * 900000).toString();

//     user.otp = newOtp;
//     user.otpExpiry = Date.now() + 5 * 60 * 1000;

//     await user.save();

//     await sendMail(email, "Resend OTP", `Your new OTP is ${newOtp}`);

//     res.json({ msg: "New OTP sent to email" });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ msg: "Server error" });
//   }
// };




import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { sendMail } from "../utils/sendEmail.js";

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

    await sendMail(email, "OTP Verification", `Your OTP is ${otp}`);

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

    await sendMail(email, "Welcome 🎉", "Your account is verified!");

    res.json({ msg: "OTP verified successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// ======================
// LOGIN (FIXED WITH JWT)
// ======================
// export const login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });

//     if (!user || !user.isVerified) {
//       return res.status(400).json({ msg: "User not verified or not found" });
//     }

//     const match = await bcrypt.compare(password, user.password);

//     if (!match) {
//       return res.status(400).json({ msg: "Invalid credentials" });
//     }

//     // 🔥 JWT TOKEN
//     const token = jwt.sign(
//       { id: user._id, email: user.email },
//       process.env.JWT_SECRET,
//       { expiresIn: "7d" }
//     );

//     res.json({
//       msg: "Login success",
//       token,
//       user: {
//         _id: user._id,
//         userId: user.userId,
//         name: user.name,
//         email: user.email,
//         phone: user.phone,
//         address: user.address,
//       },
//     });
//   } catch (err) {
//     res.status(500).json({ msg: err.message });
//   }
// };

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