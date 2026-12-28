import mongoose from "mongoose";

const connectDB = async () => {
    const connections = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB connected successfully : ${connections.connection.host}`);
};
export default connectDB;