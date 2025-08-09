import styles from '../ComponentStyles/creationPageStyles.module.css';
import { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTaskContext } from '../Context/taskContext.js';
import { toast } from 'react-toastify';
export default function CreateTask(){
    const [createTask,setcreateTask]=useState({});
    const{tasks,setTasks}=useTaskContext();
    const navigate=useNavigate();

    //making request to the backend to create a task with passing userid as parameter
    useEffect(()=>{
        if(Object.keys(createTask).length>0){
            const userId=localStorage.getItem('userId');
            fetch(`/task/create/${userId}`,{
                method:'POST',
                headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title:createTask.title,
                description:createTask.description,
                status:createTask.status
            })
            })
            .then(response=>response.json())
            .then(data=>{
                if(data.message==='successfull'){
                    setTasks((prevState)=>[data.createdTask,...prevState]);
                    navigate('/home')
                }
                else
                   toast('data.message'); 
            })
            .catch(error=>console.error('Error:', error))
        }
    },[createTask])


    function submitHandle(event){
        event.preventDefault();
        let{title,description,status}=event.target
        setcreateTask({title:title.value,description:description.value,status:status.value})
    }
    
    return (
        <>
        <div className={styles.creationHead}>
            <form onSubmit={submitHandle} className={styles.taskForm}>
                <input type='text' name="title" placeholder="enter task Title.." className={styles.inputField} required></input>
                <textarea rows={5} name="description" placeholder="enter the description..." className={styles.inputField} required></textarea>
                <select name="status" className={styles.inputField}>
                    <option value="pending">pending</option>
                    <option value="incomplete">inComplete</option>
                    <option value="completed">completed</option>
                </select>
                <hr/>
                <button type='submit'>Create</button>
            </form>
        </div>
        </>
    )
}