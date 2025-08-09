import mongoose from "mongoose";
const tasksSchema=new mongoose.Schema({
    title:{type:String,requried:true},
    description:{type:String,requried:true},
    status:{type:String,requried:true},
});
export const taskModel=new mongoose.model('tasks',tasksSchema);