import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const connect = await mongoose.connect(process.env.MONGODB_URL);
    console.log(`✅ MongoDB Connected: ${connect.connection.host}`);
  } catch (error) {
    console.log(`❌ MongoDB Connection Failed`, error);
    process.exit(1); // 1 code means exit with failure, 0 means success
  }
};
