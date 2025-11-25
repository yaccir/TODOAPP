import "../components/Header.css"
import { useEffect, useState } from "react";
function Header({input,setInput})
{
const [typedText,setInputText]=useState("");
  

   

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
  
  





    return(<div>
    
  <form action="" className="form" onSubmit={handleChange}>
      <input className="inputedit-text" 
      onChange={(e)=>{setInputText(e.target.value)}} 
      value={typedText}  type="text" />
      <input type="submit" className="savebutton0" value={"Add To-Do"} />
    </form>



    </div>

    )
}

export default Header;