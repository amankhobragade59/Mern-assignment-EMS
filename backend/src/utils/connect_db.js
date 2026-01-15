import mongoose from "mongoose"
export const connectDb = async ()=>{
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL);
        console.log(`database connected at ${conn.connection.host}`);
    } catch (error) {
        console.log(`database connected error ${error}`);
    }
}