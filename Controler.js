import Blogschema from "./models/Blogschema.js";
import Userschema from "./models/Userschema.js";
import bcrypt from "bcrypt";


export async function Register(req,res){
const {name,email,pass} =req.body;

const hpass=await bcrypt.hash(pass, 10);
const storedata =await Userschema.insertOne({
    name,email,pass:hpass,
});

if(storedata){
    return res.status(201).send("user created successfully");

    
}else{
        return res.status(500).send("cant add data");
}

}

export async function Logincontroller(req,res){
    const {email, pass} =req.body;

    const checkemail = await Userschema.findOne({email:email});
    if(checkemail) {
        const checkpass= await bcrypt.compare(pass,checkemail.pass);
        if (checkpass){
                return res.status(200).send({userid:checkemail._id});
        }
        else{
                return res.status(500).send("invalid password");
        }
    }else{
            return res.status(500).send("invaild email");
    }
}


export async function addblog(req,res){
    const { title, description, userId} =req.body;
    const user = await Userschema.findOne({_id:userId});

    if(user){
        const addblog = await Blogschema.insertOne({ title, description, userId});
        if(addblog){
            return res.status(201).send("data inserted");
        }
        else{
            return res.status(500).send("failed");
        }
    }
    else {
        return res.status(404).send("user not found");
    }
}


export async function showalldata(req,res){
    const data= await Blogschema.find()

    if(data){
        return res.status(200).send(data)

    }
    else{
        return res.status(404).send("no data found") 
    }
}


export async function showMydata(req,res){
    const {userId} = req.params
    const data=await Blogschema.find({userId:userId})
    if(data){
        return res.status(200).send(data)

    }
    else{
        return res.status(404).send("no data found") 
    }
}
