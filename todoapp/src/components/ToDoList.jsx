import { useState } from "react";
import ToDoItem from "./ToDoItem";

function ToDoList({list,setList})
{
   
    
    function handleDelete(index)
    {
        console.log("hittt")
        const newList=list.filter((item,newindex)=>{
            if(index!=newindex)
            {
                return item;
            }
            
        })
        setList(newList)
    }

 
 
 
 
 
 return(
        <div>
            {
                list.map((item,index)=>{

                        return <ToDoItem item={item} index={index} handleDelete={handleDelete} />

                
                })
            }

        </div>
    )

}
export default ToDoList;