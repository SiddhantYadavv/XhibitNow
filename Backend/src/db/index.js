import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async()=>{
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`,{dbName:DB_NAME})
        console.log("DB connected on: ",connectionInstance.connection.host);
        
    } catch (error) {
        console.error("Error connecting DB: ",error)
        process.exit(1)
    }
}

export default connectDB