import { useState } from "react";
import ToDoItem from "./ToDoItem";

function ToDoList({list,setList})
{
   
    
    function handleDelete(index)
    {
       
        const newList=list.filter((item,newindex)=>{
            if(index!=newindex)
            {
                return item;
            }
            
        })
        setList(newList)
    }


    function handleEdit(value,index)
    {
          
        const newList=list.map((item,newindex)=>{
            if(index==newindex)
            {
                return value;
            }
            else return item;
            
        })
        setList(newList)

    }
 
 
 
 
 
 return(
        <div>
            {
                list.map((item,index)=>{

                        return <ToDoItem key={index} item={item} handleEdit={handleEdit} index={index} handleDelete={handleDelete} />

                
                })
            }

        </div>
    )

}
export default ToDoList;