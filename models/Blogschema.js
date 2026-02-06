import mongoose from "mongoose"


const BlogSchema=new mongoose.Schema({
    title:{type:String},
    description:{type:String},
    userId:{type:String}
})


export default mongoose.model.Blog  || mongoose.model('Blog', BlogSchema)