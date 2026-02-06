import mongoose from "mongoose"


const UserSchema=new mongoose.Schema({
    name:{type:String},

    email:{type:String},
    pass:{type:String}
})


export default mongoose.model.User  || mongoose.model('user', UserSchema)