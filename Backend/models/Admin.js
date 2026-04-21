// models/Admin.js
import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
  adminId: String, // PYA-001
  name: String,
  email: { type: String, unique: true },
  password: String,
}, { timestamps: true });

export default mongoose.model("Admin", adminSchema);