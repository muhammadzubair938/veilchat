 import mongoose from "mongoose";
import { promise } from "zod";



type ConnectionObject ={
    isConnected?:number;
}

const connection : ConnectionObject ={}


async function dbConnect() :Promise<void>{
    if(connection.isConnected){
        console.log("database connection already connected")
        return
    }

    try{
       const db= await mongoose.connect(process.env.MONGODB_URI || '',{})

       connection.isConnected = db.connections[0].readyState
       console.log("db connection successfully connected")

    }catch(error){
        console.log("database connection failed",error)
        
        process.exit(1)
    }

}
export default dbConnect;

/*import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  throw new Error("❌ Please define MONGODB_URI in .env file");
}

let isConnected = false;

export async function dbConnect() {
  if (isConnected) return;

  try {
    const db = await mongoose.connect(MONGODB_URI);
    isConnected = !!db.connections[0].readyState;
    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ MongoDB connection failed", error);
    process.exit(1);
  }
}
export default dbConnect;
*/