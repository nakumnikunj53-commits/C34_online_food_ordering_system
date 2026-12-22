import express from "express";
import mongoose from "mongoose";
import Food from "../models/Food.js";
import { protect, adminOnly } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = express.Router();

router.get("/", asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.category && req.query.category !== "All") filter.category = req.query.category;
  if (req.query.search) filter.name = { $regex: req.query.search, $options: "i" };
  if (req.query.available !== "false") filter.isAvailable = true;
  res.json(await Food.find(filter).sort({ isFeatured: -1, createdAt: -1 }));
}));

router.get("/:id", asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) { res.status(400); throw new Error("Invalid food ID."); }
  const food = await Food.findById(req.params.id);
  if (!food) { res.status(404); throw new Error("Food item not found."); }
  res.json(food);
}));

router.post("/", protect, adminOnly, asyncHandler(async (req, res) => {
  const { name, category, price } = req.body;
  if (!name?.trim() || !category?.trim() || !Number.isFinite(Number(price)) || Number(price) < 1) {
    res.status(400); throw new Error("Valid name, category and price are required.");
  }
  const food = await Food.create({ ...req.body, price: Number(price) });
  res.status(201).json(food);
}));

router.put("/:id", protect, adminOnly, asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) { res.status(400); throw new Error("Invalid food ID."); }
  const food = await Food.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!food) { res.status(404); throw new Error("Food item not found."); }
  res.json(food);
}));

router.delete("/:id", protect, adminOnly, asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) { res.status(400); throw new Error("Invalid food ID."); }
  const food = await Food.findByIdAndDelete(req.params.id);
  if (!food) { res.status(404); throw new Error("Food item not found."); }
  res.json({ message: "Food item deleted successfully." });
}));

export default router;
