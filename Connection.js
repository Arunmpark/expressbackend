import mongoose from "mongoose";
import dotenv from 'dotenv'
dotenv.config()
 export default async function Connection(){
    const db = await mongoose.connect(`${process.env.DB_URL}/NewInExpress`)
    console.log("Database Connectd");
  return db  
 }