import {useTaskContext} from "../Context/taskContext";
import style from '../ComponentStyles/navBarStyles.module.css';
import { Outlet } from "react-router-dom";
import { useNavigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
export default function NavBar(){
    const navigate=useNavigate();
    const {isUserLogedIn,setIsUserLogedIn}=useTaskContext();
    function loginHandle(){
        navigate('/login')
    }

    function logOutHandle(event){
        event.preventDefault();
        localStorage.removeItem('userId');
        setIsUserLogedIn(false);
        navigate('/login');
    }

    return (
        <>
        <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
        />
        <nav className={style.navBar}>
            <div>
                <h1 className={style.heading}>Task Manager</h1>
                <button className={`${style.logInOut} ${isUserLogedIn?style.logOut:style.logIn}`} onClick={isUserLogedIn?logOutHandle:loginHandle}>{isUserLogedIn?'LogOut':'Login'}</button>
            </div>
        </nav>
        <Outlet/>
        </>
    )
}