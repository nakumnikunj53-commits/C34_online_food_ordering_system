import express from "express";
import mongoose from "mongoose";
import Category from "../models/Category.js";
import { protect, adminOnly } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = express.Router();
router.get("/", asyncHandler(async (req, res) => res.json(await Category.find().sort({ name: 1 }))));
router.post("/", protect, adminOnly, asyncHandler(async (req, res) => {
  if (!req.body.name?.trim()) { res.status(400); throw new Error("Category name is required."); }
  res.status(201).json(await Category.create(req.body));
}));
router.put("/:id", protect, adminOnly, asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) { res.status(400); throw new Error("Invalid category ID."); }
  const item = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!item) { res.status(404); throw new Error("Category not found."); }
  res.json(item);
}));
router.delete("/:id", protect, adminOnly, asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) { res.status(400); throw new Error("Invalid category ID."); }
  const item = await Category.findByIdAndDelete(req.params.id);
  if (!item) { res.status(404); throw new Error("Category not found."); }
  res.json({ message: "Category deleted." });
}));
export default router;
