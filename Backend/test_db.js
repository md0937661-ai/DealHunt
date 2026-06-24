import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
console.log("MONGO_URI:", process.env.MONGO_URI);
mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log("Success!");
  process.exit(0);
}).catch(err => {
  console.error("Failed:", err);
  process.exit(1);
});
