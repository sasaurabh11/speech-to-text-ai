import mongoose from "mongoose";

export async function connectDB(uri) {
  try {
    const connectionInstance = await mongoose.connect(`${uri}/speechtotext`, )
    console.log(`\n MONGODB CONNECTION SUCCESSFULL!! DB HOST ${connectionInstance.connection.host}`);
    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
}
