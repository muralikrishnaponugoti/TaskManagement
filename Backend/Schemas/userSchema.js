import mongoose from "mongoose";
const usersSchema=new mongoose.Schema({
    name:{type:String,requried:true},
    mailId:{type:String,requried:true},
    password:{type:String,requried:true},
    tasks:[{type:mongoose.Schema.Types.ObjectId,ref:'tasks'}]
});
export const userModel=new mongoose.model('users',usersSchema);