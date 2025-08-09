import { userModel } from "../Schemas/userSchema.js";
export default class userDbHandle{
    //verifyng given mailid is unique or not
    static async isUniqueMailId(mailId){
        const unique=await userModel.findOne({mailId});
        if(!unique)
            return true;
        else
            false;

    }

    //handling user creation
    static async createUser(data){
        let newUser=await new userModel(data);
        let createdUser= await newUser.save();
        if(createdUser)
            return true;
        else
            return false;
    } 

    //handling user verification
    static async verifyUser(data){
        const user=await userModel.findOne({mailId:data.mailId}).populate('tasks');
        console.log(user);
        if(user){
            if(user.password===data.password)
                return {message:'validUser',user};
            else
                return {message:'invalid password'};
        }
        else
            return {message:'invalid MailId'};
    }

    static async deleteTaskId(ids){
        let userId=ids.userId
        const user=await userModel.updateOne({_id:userId},{$pull:{tasks:ids.taskId}});
        if(user)
            return 'successfull';
        else
            return 'unSuccessfull';
    }

    static async addTaskId(ids){
        console.log('print in addTaskId',ids);
        let userId=ids.userId
        const user=await userModel.updateOne({_id:userId},{$push:{tasks:ids.taskId}});
        if(user)
            return 'successfull';
        else
            return 'unSuccessfull';
    }


}