import { useState,useEffect, use} from 'react';
import styles from '../ComponentStyles/creationPageStyles.module.css'
import { useTaskContext } from '../Context/taskContext';
import { useNavigate } from 'react-router-dom';
import { useParams } from "react-router-dom";
import { toast } from 'react-toastify';
export default function Modify(){
    const {taskId}=useParams();
    const [task,setTask]=useState({})
    const [updateTask,setUpdateTask]=useState({})
    const {setTasks}=useTaskContext();
    const navigate=useNavigate();

    //mkiang backend request to get the task
    useEffect(()=>{
        if(Object.keys(task).length===0){
          fetch(`/task/get/${taskId}`,{
                method:'GET',
                headers: {
                'Content-Type': 'application/json'
            },
            })
            .then(response=>response.json())
            .then(data=>{
                if(data.message==='successfull'){
                    setTask(data.task);
                }
                else
                    toast(data.message);
            })
            .catch(error=>console.error('Error:', error))  
        }
    },[])

    //making request to update task in backend  wtih modified task 
    useEffect(()=>{
        if(Object.keys(updateTask).length>0){
            fetch('/task/modify',{
                method:'PATCH',
                headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id:updateTask._id,
                title:updateTask.title,
                description:updateTask.description,
                status:updateTask.status
            })
            })
            .then(response=>response.text())
            .then(data=>{
                if(data==='successfull'){
                    setTasks(prevTasks => 
                    prevTasks.map(tsk => 
                        tsk._id===updateTask._id?updateTask : tsk
                    )
                );
                    navigate('/home');
                }
                else
                  toast('data');  
            })
            .catch(error=>console.error('Error:', error))
        }
    },[updateTask])

    function submitHandle(event){
        event.preventDefault();
        setUpdateTask(task)
    }

    return (
        <>
        <div className={styles.creationHead}>
            <form onSubmit={submitHandle} className={styles.taskForm}>
                <input type='text' name="title" placeholder="enter task Title.." className={styles.inputField} required value={task.title} onChange={(e) => setTask({ ...task, title: e.target.value })}></input>
                <textarea rows={5} name="description" placeholder="enter the description..." className={styles.inputField} required  value={task.description} onChange={(e) => setTask({ ...task, description: e.target.value })}></textarea>
                <select name="status" className={styles.inputField}value={task.status} onChange={(e) => setTask({ ...task, status: e.target.value })}>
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