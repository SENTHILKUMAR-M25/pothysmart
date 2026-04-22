import Product from "../models/Product.js";

/* =========================================================
   CREATE PRODUCT (WITH VARIANTS)
========================================================= */
export const createProduct = async (req, res) => {
  try {
    const { name, category, variants } = req.body;

    if (!name || !category) {
      return res.status(400).json({ msg: "Name & Category required" });
    }

    const image = req.file ? req.file.filename : "";

    // variants can come as JSON string from FormData
    let parsedVariants = [];

    if (variants) {
      parsedVariants =
        typeof variants === "string"
          ? JSON.parse(variants)
          : variants;
    }

    const product = await Product.create({
      name,
      category,
      image,
      variants: parsedVariants,
    });

    res.json({
      msg: "Product created successfully",
      product,
    });

  } catch (err) {
    console.log("CREATE PRODUCT ERROR:", err);
    res.status(500).json({
      msg: "Server error",
      error: err.message,
    });
  }
};

/* =========================================================
   GET ALL PRODUCTS
========================================================= */
export const getProducts = async (req, res) => {
  try {
    const data = await Product.find().populate("category");
    res.json(data);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

/* =========================================================
   GET SINGLE PRODUCT
========================================================= */
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("category");

    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }

    res.json(product);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

/* =========================================================
   UPDATE PRODUCT (GENERAL INFO)
========================================================= */
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }

    // update fields only if provided
    if (req.body.name !== undefined) product.name = req.body.name;
    if (req.body.category !== undefined) product.category = req.body.category;

    if (req.file) {
      product.image = req.file.filename;
    }

    const updated = await product.save();
    await updated.populate("category");

    res.json({
      msg: "Product updated successfully",
      product: updated,
    });

  } catch (err) {
    res.status(500).json({
      msg: err.message,
    });
  }
};

/* =========================================================
   ADD NEW VARIANT (WEIGHT)
========================================================= */
export const addVariant = async (req, res) => {
  try {
    const { weight, stock, marketPrice, currentPrice } = req.body;

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }

    product.variants.push({
      weight,
      stock,
      marketPrice,
      currentPrice,
    });

    await product.save();

    res.json({
      msg: "Variant added",
      product,
    });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

/* =========================================================
   UPDATE SINGLE VARIANT
========================================================= */
export const updateVariant = async (req, res) => {
  try {
    const { productId, variantIndex } = req.params;
    const update = req.body;

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }

    if (!product.variants[variantIndex]) {
      return res.status(404).json({ msg: "Variant not found" });
    }

    product.variants[variantIndex] = {
      ...product.variants[variantIndex],
      ...update,
    };

    await product.save();

    res.json({
      msg: "Variant updated successfully",
      product,
    });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

/* =========================================================
   DELETE SINGLE VARIANT
========================================================= */
export const deleteVariant = async (req, res) => {
  try {
    const { productId, variantIndex } = req.params;

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }

    product.variants.splice(variantIndex, 1);

    await product.save();

    res.json({
      msg: "Variant deleted successfully",
      product,
    });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

/* =========================================================
   DELETE PRODUCT
========================================================= */
export const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);

    res.json({ msg: "Product deleted successfully" });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};