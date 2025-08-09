import express from 'express';
import userControler from '../Controlers/usersControler.js';
const  userRouter=express();

//signIn request handler
userRouter.post('/signIn',userControler.userVerification);

//signUp request handler
userRouter.post('/signUp',userControler.userCreation);


export default userRouter;