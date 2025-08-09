import express from 'express';
import { mongooseConnect } from './dbConnection/dbConnection.js';
import taskRouter from './routes/taskRoutes.js';
import userRouter from './routes/userRoutes.js';
import dotenv from 'dotenv';
dotenv.config();
const server=express();
server.use(express.json());
server.get('/',(req,res)=>{
res.status(200).send('hello world');
})
// handling all requests related to users
server.use('/user',userRouter);

//handling all requests related to tasks
server.use('/task',taskRouter);

// handling rest of all requests
server.use((req,res)=>{
    res.status(404).send('some thing went wrong please try again');
})

server.listen(5000,()=>{
    console.log('server is listening from the port 5000');
    mongooseConnect();
})