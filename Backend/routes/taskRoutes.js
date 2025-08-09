import express from 'express';
import taskControler from '../Controlers/tasksControler.js';
const taskRouter=express();

//task creation request handling
taskRouter.post('/create/:userId',taskControler.createTask);

//task deletion request handling
taskRouter.delete('/delete',taskControler.deleteTask);

//task modification request handling
taskRouter.patch('/modify',taskControler.modifyTask);

taskRouter.get('/get/:taskId',taskControler.getTask);

export default taskRouter;