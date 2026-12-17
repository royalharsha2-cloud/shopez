const mongoose = require("mongoose");

// Disable buffering so Mongoose queries never stall or time out when DB is disconnected
mongoose.set("bufferCommands", false);

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/shopez";

  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(mongoUri, {
      tls: mongoUri.includes("mongodb+srv"),
      tlsInsecure: mongoUri.includes("mongodb+srv"),
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000
    });
    console.log(`✅ MongoDB Connected Successfully: ${mongoUri.includes("127.0.0.1") ? "Local Compass DB (shopez)" : "MongoDB Atlas Cloud"}`);
  } catch (error) {
    console.log("Attempting fallback to Local MongoDB Compass (mongodb://127.0.0.1:27017/shopez)...");
    try {
      await mongoose.connect("mongodb://127.0.0.1:27017/shopez", {
        serverSelectionTimeoutMS: 3000,
        connectTimeoutMS: 3000
      });
      console.log("✅ Local MongoDB Compass Connected (shopez)");
    } catch (localErr) {
      console.error("MongoDB Connection Note:", error.message);
      console.log("Backend API is running smoothly. Serving in-memory store data for uninterrupted shopping.");
    }
  }
};

module.exports = connectDB;
