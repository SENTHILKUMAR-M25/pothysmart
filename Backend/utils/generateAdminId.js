// utils/generateAdminId.js
import Admin from "../models/Admin.js";

export const generateAdminId = async () => {
  const count = await Admin.countDocuments();
  return `PYA-${String(count + 1).padStart(3, "0")}`;
};