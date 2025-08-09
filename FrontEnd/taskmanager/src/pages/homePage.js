import { Link} from 'react-router-dom';
import styles from '../ComponentStyles/homePageStyles.module.css';
import { useTaskContext } from '../Context/taskContext.js';
import TaskCard from '../Components/taskCard.js';
import { useEffect } from 'react';
export default function HomePage(){
    const {tasks}=useTaskContext();
    return <>
    <div className={styles.haedDiv}>
        <div>
            <Link to='/createTask' className={styles.newCreation}><>Create New</></Link>
            {tasks.length>0?<div className={styles.tasksList}>
                {tasks.map((tsk,index)=><TaskCard key={index} task={tsk}/>)}
            </div>:<h2>as of now no tasks are created</h2>}
        </div>
    </div>
    </>
}