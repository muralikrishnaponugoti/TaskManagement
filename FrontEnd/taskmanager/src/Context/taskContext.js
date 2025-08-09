import { createContext, useContext, useState } from "react";
const taskContext=createContext();

function useTaskContext(){
    const value=useContext(taskContext);
    return value;
}

function TaskContext({children}){
    const [isUserLogedIn,setIsUserLogedIn]=useState(false);
    const [tasks,setTasks]=useState([]);
    return(
        <taskContext.Provider 
        value={{isUserLogedIn,setIsUserLogedIn,
            tasks,setTasks
            }}>
            {children}
        </taskContext.Provider>
    )
}

export {useTaskContext,TaskContext}