import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
orderId: {
  type: String,
  unique: true,
},
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
        },
        weight: String,
        price: Number,
        quantity: Number,
      },
    ],

    billingAddress: {
      name: String,
      phone: String,
      email: String,
      address: String,
    },

    shippingAddress: {
      name: String,
      phone: String,
      email: String,
      address: String,
    },

    totalAmount: Number,
    status: {
      type: String,
      default: "Placed",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);