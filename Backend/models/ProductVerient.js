import mongoose from "mongoose";

const variantSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    weight: String, // 50g, 100g

    currentPrice: Number,
    marketPrice: Number,

    stock: Number,
  },
  { timestamps: true }
);

export default mongoose.model("ProductVariant", variantSchema);