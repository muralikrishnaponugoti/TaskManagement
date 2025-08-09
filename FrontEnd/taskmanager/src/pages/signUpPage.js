import style from '../ComponentStyles/loginPageStyles.module.css'
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
export default function SignUp(){
    const [addUser,setAddUser]=useState({});
    const navigate=useNavigate();
    useEffect(()=>{
        if(Object.keys(addUser).length>0){
            fetch('/user/signUp', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name:addUser.name,
                mailId:addUser.mailId,
                password:addUser.password
            })
            })
            .then(response => {
                return response.text()})
            .then(data =>{ // the expected values for data is duplicate,successfull or unSuccessfull
                console.log(data);
                if(data==='successfull')
                    navigate('/login');
                else
                    toast(data);
                
            })
            .catch(error => console.error('Error:', error));
        }
    },[addUser])


     function handleSignUp(event){
        event.preventDefault();
        let {name,mailId,password}=event.target;
        setAddUser({name:name.value,mailId:mailId.value,password:password.value});
    }
    return(
        <>
         <div className={style.loginForm}>
            <h1>SignUp</h1>
            <form onSubmit={handleSignUp}>
                <input type="text" name="name" placeholder="entre your Name..." required className={style.inputField}/>
                <input type="email" name="mailId" placeholder="entre your Email..." required className={style.inputField}/>
                <br/>
                <input type="password" name="password" placeholder="entre your password..." required className={style.inputField}/>
                <button type='submit'>SignUp</button>
            </form>
            <hr/>
         </div>
        </>
    )
}