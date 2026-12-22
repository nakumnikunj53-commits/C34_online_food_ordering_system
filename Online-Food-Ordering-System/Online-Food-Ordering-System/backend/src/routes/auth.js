import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { config } from "../config.js";
import { protect } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = express.Router();

function tokenFor(user) {
  return jwt.sign({ id: user._id, role: user.role }, config.jwtSecret, { expiresIn: "7d" });
}

router.post("/register", asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name?.trim() || !email?.trim() || !password) {
    res.status(400); throw new Error("Name, email and password are required.");
  }
  if (password.length < 8) { res.status(400); throw new Error("Password must contain at least 8 characters."); }
  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) { res.status(409); throw new Error("An account with this email already exists."); }
  const user = await User.create({ name, email, password });
  res.status(201).json({ token: tokenFor(user), user: { id: user._id, name: user.name, email: user.email, role: user.role } });
}));

router.post("/login", asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: (email || "").toLowerCase() }).select("+password");
  if (!user || !(await user.comparePassword(password || ""))) {
    res.status(401); throw new Error("Invalid email or password.");
  }
  res.json({ token: tokenFor(user), user: { id: user._id, name: user.name, email: user.email, role: user.role } });
}));

router.get("/me", protect, (req, res) => {
  res.json({ user: { id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role } });
});

export default router;
