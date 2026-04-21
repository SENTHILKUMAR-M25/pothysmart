import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    productId: {
      type: String,
      unique: true,
    },

    name: {
      type: String,
      required: true,
    },

    image: String,

    // ✅ VARIANTS (IMPORTANT FIX)
    variants: [
      {
        weight: String,        // "50g"
        stock: Number,         // 10
        marketPrice: Number,   // 100
        currentPrice: Number,  // 80
      }
    ],

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
  },
  { timestamps: true }
);

productSchema.pre("save", async function () {
  if (this.productId) return;

  const count = await mongoose.model("Product").countDocuments();
  this.productId = `PRO-${String(count + 1).padStart(3, "0")}`;
});

export default mongoose.model("Product", productSchema);