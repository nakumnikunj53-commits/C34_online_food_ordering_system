import mongoose from "mongoose";
import app from "./app.js";
import { config } from "./config.js";

if (!config.mongoUri) {
  console.error("MONGO_URI is missing. Create backend/.env using .env.example.");
  process.exit(1);
}
try {
  await mongoose.connect(config.mongoUri);
  console.log("MongoDB connected.");
  app.listen(config.port, () => console.log(`API running at http://localhost:${config.port}`));
} catch (error) {
  console.error("Unable to connect to MongoDB:", error.message);
  process.exit(1);
}
