import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 90 },
  description: { type: String, default: "", maxlength: 500 },
  category: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 1 },
  image: { type: String, default: "" },
  isAvailable: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Food", foodSchema);
