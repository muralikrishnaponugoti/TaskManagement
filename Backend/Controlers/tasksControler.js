import taskDbHandle from "../dbHandle/tasksDbHandle.js"
import userDbHandle from "../dbHandle/usersDbHandle.js";
export default class taskControler{
static async createTask(req,res){
    const data=req.body
    const addedTask=await taskDbHandle.createTask(data);
    if(addedTask?.message && addedTask.message==='successfull'){
        const taskAddedInUser=await userDbHandle.addTaskId({taskId:addedTask.createdTask.id,userId:req.params.userId});
        if(taskAddedInUser==='successfull'){
            res.status(200).send(addedTask);//addedTask consists properties {message:value,createdTask:value}
        }
        else
            res.status(400).send({message:'some thing went wrong while creation of task'})
    }
    else
        res.status(400).send({message:'some thing went wrong while creation of task'});

}

static async deleteTask(req,res){
    const taskId=req.query.taskId
    const userId=req.query.userId
    const isDeleted=await taskDbHandle.deleteTask(taskId);
    res.type('text');
    if(isDeleted==='successfull'){
        const deletedInUser=await userDbHandle.deleteTaskId({taskId,userId});
        if(deletedInUser){
            res.status(200).send('successfull');
        }
        else{
            res.status(400).send('some thing went wrong while deleting the task');
        }
    }
    else
        res.status(400).send('some thing went wrong while deleting the task');
}

static async modifyTask(req,res){
    const data=req.body
    const isModified=await taskDbHandle.modfyTask(data);
    res.type('text');
    if(isModified==='successfull'){
        res.status(200).send('successfull');
    }
    else
        res.status(400).send('some thing went wrong while modifying the task');
}

static async getTask(req,res){
    const taskId=req.params.taskId;
    const task=await taskDbHandle.getTask(taskId);
    if(task.message==='successfull')
        res.status(200).send(task);
    else
        res.status(400).send({message:"some thing went wrong while geting the task"});
}

}