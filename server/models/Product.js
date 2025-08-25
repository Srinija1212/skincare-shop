import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, index: true },
    brand: { type: String, default: "Skincare Co." },
    category: { type: String, default: "General" }, // e.g., Serum, Cleanser, Sunscreen
    description: { type: String, default: "" },
    images: [{ type: String }], // URLs
    price: { type: Number, required: true, min: 0 },
    countInStock: { type: Number, default: 0, min: 0 },
    ingredients: [{ type: String }], // e.g., Niacinamide, Hyaluronic Acid
    skinTypes: [{ type: String }], // e.g., Oily, Dry, Sensitive
    tags: [{ type: String }],
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
