// models/User.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  userId: String, // py-001
  name: String,
  email: { type: String, unique: true },
  phone: String,
  address: String,
  password: String,

  otp: String,
  otpExpiry: Date,
  isVerified: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("User", userSchema);