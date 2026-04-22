import Category from "../models/Category.js";
import { generateCategoryId } from "../utils/generateCategoryId.js";
// export const createCategory = async (req, res) => {
//   try {
//     const { name } = req.body;
//     const image = req.file ? req.file.filename : null;

//     const categoryId = await generateCategoryId();

//     const category = await Category.create({
//       categoryId,
//       name,
//       image,
//     });

//     res.json({ msg: "Category created", category });

//   } catch (err) {
//     res.status(500).json({ msg: "Server error" });
//   }
// };

export const createCategory = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ msg: "Name is required" });
    }

    const image = req.file ? req.file.filename : null;

    const categoryId = await generateCategoryId();

    const category = await Category.create({
      categoryId,
      name,
      image,
    });

    return res.status(201).json({
      msg: "Category created",
      category,
    });

  } catch (err) {
    console.error("CREATE CATEGORY ERROR:", err);
    return res.status(500).json({
      msg: err.message,
    });
  }
};

export const getCategories = async (req, res) => {
  try {
    const data = await Category.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};
export const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({ msg: "Category not found" });
    }

    res.json(category);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};
export const updateCategory = async (req, res) => {
  try {
    const { name } = req.body;

    const updatedData = {
      name,
    };

    if (req.file) {
      updatedData.image = req.file.filename;
    }

    const category = await Category.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    if (!category) {
      return res.status(404).json({ msg: "Category not found" });
    }

    res.json({ msg: "Category updated", category });

  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};
export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);

    if (!category) {
      return res.status(404).json({ msg: "Category not found" });
    }

    res.json({ msg: "Category deleted" });

  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};