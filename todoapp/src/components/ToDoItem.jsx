import { useState } from "react"

export default function ToDoItem( { item,index,handleDelete,handleEdit})
{   
const [editedinput,setEditedinput]=useState(false)
const [newtyped,setnewtyped]=useState(item);

function handlesave()
{
    setEditedinput(false);
    handleEdit(newtyped,index)
}


    return(

<div>

{editedinput==true&& <> <input type="text" onChange={(e)=>setnewtyped(e.target.value)} value={newtyped}  placeholder={item}/> 
<button onClick={handlesave}>Save</button></>  }

{editedinput==false && <><p>{item}</p> <button onClick={()=>{ setEditedinput(true)}}>edit</button></>}


<button onClick={()=>{handleDelete(index)}}>delete</button>
</div>

    )
}