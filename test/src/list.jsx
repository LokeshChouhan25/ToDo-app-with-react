import { useState } from "react";
import "./todolist.css";

export function App() {
  let [todolist, settodolist] = useState([]);

  let saveToDoList = (event) => {
    let toname = event.target.toname.value;
    if (!todolist.includes(toname)) {
        let finaltodolist=[...todolist,toname]
        settodolist(finaltodolist)
    }
    else{
      alert("ToDo name AllReady Exist...")
    }
    event.preventDefault();
  }
  let list=todolist.map((value,index)=>{
    return(
          <ToDOlistItems value={value} key={index} indexnumber={index} 
          todolist={todolist}
          settodolist={settodolist}
          
          />

    )
  })
  return (
    <div>
      <h1>ToDo list</h1>
      <form onSubmit={saveToDoList}>
        <input type="text" name="toname" /> <button>Save</button>
      </form>
      <div className="outerdiv">
      <ul>
        {list}
      </ul>
      </div>
    </div>
  );
}
function  ToDOlistItems({value,indexnumber,todolist,settodolist}){
  let [status,setstatus]=useState(false)
  let deletrow=()=>{
    let finaldata=todolist.filter((v,i)=>i!=indexnumber)
    settodolist(finaldata)
  }
  let checkStatus=()=>{
 setstatus(!status)
  }
  return(
    <li className={(status)?"complittodo":''} onClick={checkStatus}>{indexnumber+1} {value} <span onClick={deletrow}>&times;</span></li>
  )
}
