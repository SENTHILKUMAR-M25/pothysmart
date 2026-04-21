// controllers/adminController.js
import Admin from "../models/Admin.js";
import bcrypt from "bcryptjs";
import { generateAdminId } from "../utils/generateAdminId.js";

// REGISTER
export const adminRegister = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const existing = await Admin.findOne({ email });
    if (existing) return res.status(400).json({ msg: "Admin already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const adminId = await generateAdminId();

    const admin = await Admin.create({
      adminId,
      name,
      email,
      password: hashed,
    });

    res.json({
      msg: "Admin registered successfully",
      adminId: admin.adminId,
    });

  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

// LOGIN
export const adminLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await Admin.findOne({ email });

    if (!admin) return res.status(400).json({ msg: "Admin not found" });

    const match = await bcrypt.compare(password, admin.password);

    if (!match) return res.status(400).json({ msg: "Invalid password" });

    res.json({
      msg: "Login success",
      admin: {
        id: admin.adminId,
        name: admin.name,
        email: admin.email,
      },
    });

  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

