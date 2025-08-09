import { taskModel } from "../Schemas/tasksSchema.js";
import mongoose from "mongoose";
export default class taskDbHandle{
    static async createTask(data){
        try{
            const newTask=await new taskModel(data);
            const createdTask=await newTask.save();
            if(createdTask)
                return {message:'successfull',createdTask};
            else
                return {message:'unsuccessfull'};
        }
        catch(err){
            console.log(err);
            return {message:'unsuccessfull'};
        }
        
    }

    static async deleteTask(id){
        try{
            const DeletedTask=await taskModel.deleteOne({_id:id});
            if(DeletedTask.acknowledged)
                return 'successfull';
            else
                return 'unSuccessfull'
        }
        catch(err){
            console.log(err);
            return 'unsuccessfull';
        }
    }

    static async modfyTask(data){
        try{
            const{id,...rest}=data;
            const updatedTask=await taskModel.findByIdAndUpdate(id,rest,{new:true});
            if(updatedTask)
                return 'successfull'
        }
        catch(err){
            console.log(err);
            return 'unSuccessfull'
        }

    }

    static async getTask(taskId){
        try{
            const task=await taskModel.findById(taskId);
            if(task)
                return{message:'successfull',task:task};
        }
        catch(err){
            console.log(err);
            return {message:'unsuccessfull'};
        }

    }
}