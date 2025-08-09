import userDbHandle from "../dbHandle/usersDbHandle.js";
import jwt from 'jsonwebtoken';
export default class userControler{
        //user creation and returning the response
    static async userCreation(req,res){
        let {name,mailId,password}=await req.body;
        const unique=await userDbHandle.isUniqueMailId(mailId);
        console.log(unique);
        if(!unique)
            res.status(400).send('duplicate');
        else{
            console.log(name,mailId,password);
            const isCreated=await userDbHandle.createUser({name,mailId,password});
            if(isCreated){
                res.type('text')
                res.status(200).send('successfull');
            }
            else
                res.status(400).send('unSuccessfull');

        }
    }

    //verfying the user the return the response
   static async userVerification(req,res){
        let{mailId,password}=await req.body;
        const result=await userDbHandle.verifyUser({mailId,password});
        if(result?.message && result.message==='invalid MailId'){
            res.status(200).send({message:'invalid MailId'});
        }
        else
            if(result?.message && result.message==='invalid password')
                res.status(200).send({message:'invalid password'});
            else
                if(result?.message && result.message==='validUser'){
                    const token = jwt.sign(
                        {
                            mailId:result.user.mailId,
                            password:result.user.password
                        },
                        process.env.secretKey,
                        {
                        expiresIn: '24h',
                        }
                    );
                    res.status(200).send({token:token,...result});
                }
                else
                    res.status(400).send({message:'some thing went wrong'});

    }

    
}