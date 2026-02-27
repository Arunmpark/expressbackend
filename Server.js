import express,  { json }  from "express";
import Connection from "./Connection.js";
import router from "./Router.js";
import cors from "cors"
import dotenv from "dotenv"
dotenv.config();

const app=express();
app.use(express.json({limit:'50mb'}))
app.use(cors())
app.use("/api",router)
Connection().then(()=>{
    app.listen(process.env.PORT,()=>{
        console.log(`server created successfully http://localhost:${process.env.PORT}`);
        
    });
    
})
.catch(()=>{
    console.log("cant access db");
    
})