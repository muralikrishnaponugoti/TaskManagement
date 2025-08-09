import { useNavigate } from "react-router-dom";
export default function ProtectedRout({children}){
    const navigate=useNavigate();
    const userId=localStorage.getItem('userId');
    if(!userId){
        navigate('/login');
    }
    else
        return children;
}