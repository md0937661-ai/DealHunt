import mongoose from "mongoose";
import fs from "fs";

export const connectDatabase = async () => {
  try {
    await mongoose.connect(
      process.env.MONGO_URI
    );
    console.log("Database Connected...");
    fs.writeFileSync("db_status.txt", "Connected");
  } catch (error) {
    console.error("Database Connection Error:", error);
    fs.writeFileSync("db_status.txt", "Error: " + error.message);
  }
};
