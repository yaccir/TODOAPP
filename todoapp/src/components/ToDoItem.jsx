export default function ToDoItem( { item,index,handleDelete})
{   

 

    return(

<div>

<p>{item}</p>
<button onClick={()=>{handleDelete(index)}}>delete</button>
</div>

    )
}