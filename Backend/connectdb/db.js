import mongoose from "mongoose";
import mogoose from "mongoose";

const connectdb = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`Database connected ${mongoose.connection.host}`);
    
  } catch (err) {

    console.log(err.message);
    

  }
};
export default connectdb;
