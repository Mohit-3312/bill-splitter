import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log("connection success:", conn.connection.host);
  } catch (error) {
    console.log("databse error:", error);
    throw error;
  }
};
export default connectDB;
