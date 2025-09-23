import mongoose from "mongoose";

/**
 * Connects to MongoDB using Mongoose.
 * 
 * @async
 * @function connectDB
 * @returns {Promise<void>} - Resolves if connection is successful, rejects if there is an error.
 */
const connectDB = async () => {
  try {
    // Enable strict query mode (prevents unexpected query behavior)
    mongoose.set('strictQuery', true);

    // Connect to MongoDB using the URL from environment variables
    const url = process.env.MONGO_URL;
    if (!url) {
      throw new Error("MongoDB connection string (MONGO_URL) is not defined in .env file.");
    }

    await mongoose.connect(url, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ MongoDB connected successfully");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1); // Exit process with failure
  }
};

export default connectDB;
