
import "../components/ToDoItem.css"
import { useEffect, useState } from "react"

export default function ToDoItem( { item,index,handleDelete,handleEdit})
{   
const [editedinput,setEditedinput]=useState(false)
const [newtyped,setnewtyped]=useState(item);
const [flag,setFlag]=useState(() => {
    
    return JSON.parse(localStorage.getItem("flag") || "false");
  });

useEffect(()=>{
     localStorage.setItem("flag", JSON.stringify(flag));
},[flag])

function handlesave()
{
    setEditedinput(false);
    handleEdit(newtyped,index)
}


    return(

<div className="todoitemcontainer">

{editedinput==true&& <> <input type="text" className="inputedit-text0" onChange={(e)=>setnewtyped(e.target.value)} value={newtyped}  placeholder={item}/> 
<button className="button-all" onClick={handlesave}>Save</button></>  }

{editedinput==false && <><p className="input-text" 
 onClick={()=>{setFlag(!flag)}} 
 style={{textDecoration:flag?"line-through":"none",
     color: flag ? "red" : "black"}}
  >{item}</p>
 <button className="button-all" onClick={()=>{ setEditedinput(true)}}>Edit</button></>}


<button className="button-del" onClick={()=>{handleDelete(index)}}>Delete</button>
</div>

    )
}