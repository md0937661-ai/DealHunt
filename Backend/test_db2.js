import mongoose from "mongoose";
import dotenv from "dotenv";
import dns from "dns";
dns.setServers(["1.1.1.1"]);
dotenv.config();
mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log("Success!");
  process.exit(0);
}).catch(err => {
  console.error("Failed:", err);
  process.exit(1);
});
