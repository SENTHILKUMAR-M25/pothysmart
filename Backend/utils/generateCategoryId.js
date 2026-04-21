import Category from "../models/Category.js";

export const generateCategoryId = async () => {
  const count = await Category.countDocuments();
  return `CAT-${String(count + 1).padStart(3, "0")}`;
};