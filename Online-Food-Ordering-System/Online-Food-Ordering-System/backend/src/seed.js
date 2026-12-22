import mongoose from "mongoose";
import { config } from "./config.js";
import User from "./models/User.js";
import Food from "./models/Food.js";
import Category from "./models/Category.js";

if (!config.mongoUri) {
  console.error("MONGO_URI is missing. Create backend/.env first.");
  process.exit(1);
}

await mongoose.connect(config.mongoUri);

const adminEmail = (process.env.ADMIN_EMAIL || "34@lj.ac.in").toLowerCase();
const adminPassword = process.env.ADMIN_PASSWORD || "ChangeThisAdmin123!";
const studentName = process.env.STUDENT_NAME || "Your Name";

let admin = await User.findOne({ email: adminEmail });
if (!admin) {
  admin = await User.create({ name: studentName, email: adminEmail, password: adminPassword, role: "admin" });
  console.log(`Admin created: ${adminEmail}`);
} else {
  console.log(`Admin already exists: ${adminEmail}`);
}

const categoryData = [
  { name: "Pizza", emoji: "🍕" }, { name: "Burgers", emoji: "🍔" },
  { name: "Indian", emoji: "🍛" }, { name: "Snacks", emoji: "🍟" },
  { name: "Drinks", emoji: "🥤" }, { name: "Desserts", emoji: "🍰" }
];
for (const category of categoryData) {
  await Category.updateOne({ name: category.name }, { $setOnInsert: category }, { upsert: true });
}

if (await Food.countDocuments() === 0) {
  await Food.insertMany([
    { name: `${studentName} Special Pizza`, description: "Our signature loaded pizza with fresh toppings and cheese.", category: "Pizza", price: 249, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900", isFeatured: true },
    { name: "Classic Margherita", description: "Fresh mozzarella, basil and rich tomato sauce.", category: "Pizza", price: 179, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900" },
    { name: "Crispy Veg Burger", description: "Crunchy veggie patty, lettuce and house sauce.", category: "Burgers", price: 139, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900", isFeatured: true },
    { name: "Paneer Tikka Wrap", description: "Spiced paneer, onion and mint chutney wrap.", category: "Indian", price: 159, image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=900" },
    { name: "Masala Fries", description: "Golden fries tossed with our house masala.", category: "Snacks", price: 89, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900" },
    { name: "Cold Coffee", description: "Chilled creamy coffee with a hint of chocolate.", category: "Drinks", price: 99, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900" },
    { name: "Chocolate Brownie", description: "Warm chocolate brownie for a sweet finish.", category: "Desserts", price: 119, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900" }
  ]);
  console.log("Demo food menu created.");
}
await mongoose.disconnect();
console.log("Seed completed.");
