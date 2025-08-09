import styles from '../ComponentStyles/homePageStyles.module.css';
import { useEffect,useState } from 'react';
import {useTaskContext} from '../Context/taskContext.js'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';
export default function TaskCard({task}){
    const [deleteTask,setDeleteTask]=useState(false);
    const{tasks,setTasks}=useTaskContext();

    //making requst to the backend for to delete the task which consists the passed the taskId
    useEffect(()=>{
        if(deleteTask){
            const userId=localStorage.getItem('userId')
            fetch(`/task/delete/?taskId=${deleteTask}&userId=${userId}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                })
                })
                .then(response => {
                    return response.text()})
                .then(data =>{
                    if(data==='successfull'){
                        let upTasks=tasks;
                        upTasks=upTasks.filter(task=>task._id!==deleteTask)
                        setTasks([...upTasks]);
                        setDeleteTask(false);
                    }
                    else
                        toast(data);
                })
                .catch(error => console.error('Error:', error));
        }
    },[deleteTask])

    function handleDelete(event){
        event.preventDefault();
        setDeleteTask(event.target.id);
    }


    return (
        <>
        <div className={styles.task} style={{borderColor:task.status==='pending'?'red':task.status==='inComplete'?'orange':'green'}}>
            <span className={styles.taskHighlets}> <span><h4>Status:</h4><span>{task.status}</span></span></span>
            <span><h2>Title: </h2>{task.title}</span>
            <span><h2>description: </h2> {task.description}</span>
            <hr/>
            <div className={styles.taskToogles}>
                <Link to={`/modify/${task._id}`}><button id={task._id} className={styles.modifyBtn}>Modify</button></Link>
                <button onClick={handleDelete} id={task._id} className={styles.deleteBtn}>Delete</button>
            </div>
        </div>
        </>
    )
}