import style from '../ComponentStyles/loginPageStyles.module.css'
import { Link, useNavigate } from 'react-router-dom'
import { useState,useEffect } from 'react';
import { useTaskContext } from '../Context/taskContext';
import { toast } from 'react-toastify';
export default function LoginUser(){

    const navigate=useNavigate();
    const {setIsUserLogedIn,setTasks}=useTaskContext();
    const [user,setUser]=useState({})
    const [allDone,setAllDone]=useState(false);

    useEffect(()=>{
        if(allDone){
            navigate('/home');
        }
    },[allDone])


    useEffect(()=>{
        if(Object.keys(user).length>0){
            async function verifyUser(){
                fetch('/user/signIn', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    mailId:user.mailId,
                    password:user.password
                })
                })
                .then(response => {
                    return response.json()})
                .then(data =>{
                    if(data.message==='validUser'){
                        localStorage.setItem('userId',data.user._id);
                        localStorage.setItem('jwtAuth',data.token)
                        setIsUserLogedIn(true);
                        setTasks([...data.user.tasks]);
                        setAllDone(true);
                    }
                    else
                        toast(data.message);
                })
                .catch(error => console.error('Error:', error));
            }
            verifyUser();
        }
    },[user])
    

    function handleLogin(event){
        event.preventDefault();
        setUser({mailId:event.target.mailId.value,password:event.target.password.value})
    }

    return(
        <>
         <div className={style.loginForm}>
            <h1>Sign In</h1>
            <form onSubmit={handleLogin}>
                <input type="email" name="mailId" placeholder="entre your Email..." required className={style.inputField}/>
                <br/>
                <input type="password" name="password" placeholder="entre your password..." required className={style.inputField} />
                <button type='submit'>Sign IN</button>
            </form>
            <hr/>
            <Link to='/signUp'>SignUp</Link>
         </div>
        </>
    )
}