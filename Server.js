import express,  { json }  from "express";
import Connection from "./Connection.js";
import router from "./Router.js";
import cors from "cors"


const app=express();
app.use(express.json())
app.use(cors())
app.use("/api",router)
Connection().then(()=>{
    app.listen(3000,()=>{
        console.log("server created successfully");
        
    });
    
})
.catch(()=>{
    console.log("cant access db");
    
})