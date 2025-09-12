import mongoose from "mongoose";

const schema = mongoose.Schema;

const productSchema = new schema({
  name: String,
  category: String,
  price: Number,
  inStock: Boolean,
  tags: [String],
}, { timestamps: true });

export const Product = mongoose.model("Product", productSchema);
