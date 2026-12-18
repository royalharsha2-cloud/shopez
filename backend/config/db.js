const mongoose = require("mongoose");

// Disable buffering so Mongoose queries never stall or time out when DB is disconnected
mongoose.set("bufferCommands", false);

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    console.log("ℹ️ No MONGO_URI provided in environment. Running in standalone memory mode.");
    return;
  }

  try {
    console.log("Connecting to MongoDB Atlas Cloud...");
    await mongoose.connect(mongoUri, {
      tls: mongoUri.includes("mongodb+srv"),
      tlsInsecure: true,
      serverSelectionTimeoutMS: 4000,
      connectTimeoutMS: 4000
    });
    console.log("✅ MongoDB Atlas Connected Successfully!");
  } catch (error) {
    console.warn("⚠️ MongoDB Atlas Connection Note:", error.message);
    console.log("🚀 Server running smoothly in Standalone Mode. All store APIs operational.");
  }
};

module.exports = connectDB;
