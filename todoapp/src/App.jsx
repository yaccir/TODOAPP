import { useEffect, useState } from "react";
import ToDoList from "./components/ToDoList";
import "../src/App.css"
import Header from "./components/Header";

export default function App()
{
   const [input,setInput] = useState(() => {
    
    return JSON.parse(localStorage.getItem("input") || "[]");
  });
  
return(
  <div className="container">
    <h1 className="heading">To-Do-List</h1>

    <Header input={input} setInput={setInput}/>
  
  
    <ToDoList list={input} setList={setInput}/>
  </div>
)
}