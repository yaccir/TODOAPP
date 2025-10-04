import { useEffect, useState } from "react";
import ToDoList from "./components/ToDoList";

export default function App()
{
  const [typedText,setInputText]=useState("");
  

    const [input,setInput] = useState(() => {
    
    return JSON.parse(localStorage.getItem("input") || "[]");
  });

  useEffect(() => {

    localStorage.setItem("input", JSON.stringify(input));
  }, [input]);



  function handleChange(event)
  {
    event.preventDefault();
    if(typedText.trim()==="")
    {
      alert("blank input")
    return;
    }
      
   if (input.some(item => item.toLowerCase()==(typedText.toLowerCase()))) {
  alert("duplicate input");
  return;
}
    
       setInput([...input,typedText])

         setInputText("");

   
  }
  
  



return(
  <div>
    <form action="" onSubmit={handleChange}>
      <input onChange={(e)=>{setInputText(e.target.value)}} value={typedText}  type="text" />
      <input type="submit" value={"Save"} />
    </form>
    <ToDoList list={input} setList={setInput}/>
  </div>
)
}