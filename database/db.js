import mongoose from "mongoose";

export const connectionToDb = async () => {
    try{
         await mongoose.connect(process.env.MONGODB_URI);
         console.log("Database connected successfully");
    }catch(e){
        console.error("Failed to connect to the database: ",e.message);
        process.exit(1);
    }
 }
 