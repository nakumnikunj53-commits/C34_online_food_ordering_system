import express from "express";
import mongoose from "mongoose";
import Order from "../models/Order.js";
import Food from "../models/Food.js";
import { protect, adminOnly } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = express.Router();

router.post("/", protect, asyncHandler(async (req, res) => {
  const { items, customerName, phone, address } = req.body;
  if (!Array.isArray(items) || items.length === 0 || !customerName?.trim() || !phone?.trim() || !address?.trim()) {
    res.status(400); throw new Error("Cart items, customer name, phone and delivery address are required.");
  }
  const normalized = [];
  for (const item of items) {
    if (!mongoose.isValidObjectId(item.foodId) || !Number.isInteger(Number(item.quantity)) || Number(item.quantity) < 1) {
      res.status(400); throw new Error("Invalid food item or quantity.");
    }
    const food = await Food.findOne({ _id: item.foodId, isAvailable: true });
    if (!food) { res.status(400); throw new Error("One of the selected food items is unavailable."); }
    normalized.push({ food: food._id, name: food.name, price: food.price, quantity: Number(item.quantity) });
  }
  const subtotal = normalized.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal >= 499 ? 0 : 30;
  const order = await Order.create({
    user: req.user._id, customerName, phone, address, items: normalized,
    subtotal, deliveryFee, total: subtotal + deliveryFee
  });
  res.status(201).json(order);
}));

router.get("/my", protect, asyncHandler(async (req, res) => {
  res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 }));
}));

router.get("/", protect, adminOnly, asyncHandler(async (req, res) => {
  res.json(await Order.find().populate("user", "name email").sort({ createdAt: -1 }));
}));

router.patch("/:id/status", protect, adminOnly, asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) { res.status(400); throw new Error("Invalid order ID."); }
  const allowed = ["Placed", "Preparing", "Out for delivery", "Delivered", "Cancelled"];
  if (!allowed.includes(req.body.status)) { res.status(400); throw new Error("Invalid order status."); }
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!order) { res.status(404); throw new Error("Order not found."); }
  res.json(order);
}));

export default router;
