import { useState } from "react";
import "./App.css";

export function App(){
    const [dob,setdob]=useState("01/01/1970");
    const [date,setdate]=useState("");
    let x,y;
    const calculateage=()=>{
        x=new Date(dob).getFullYear();
        y=new Date().getFullYear();
        setdate(y-x);
    }
    const [progress,setprogress]=useState(0)
    const [days,setdays]=useState(0)
   
let years = Math.floor(days / 365);
let remDays = days % 365;

let months = Math.floor(remDays / 30);
remDays = remDays % 30;

let weeks = Math.floor(remDays / 7);
let finalDays = remDays % 7;

   
    return(
        <>
        <input type="date" placeholder="Enter Date of Birth" onChange={e=>setdob(Number(e.target.value))}/>
        <button onClick={()=>calculateage()}>Calculate Age</button>
        <h3> Age : {date}</h3>
        <div style={{width:1000,padding:50,backgroundColor:"red"}}>
            <div style={{width:`${progress}%`,height:30,background:"yellow"}}></div>
            <button onClick={()=>setprogress(progress+5)}>Increment</button>
            <button onClick={()=>setprogress(progress-5)}>decrement</button>

        </div>
        <div>
            <input type="number" placeholder="enter number of days" onChange={e=>setdays(Number(e.target.value))}/>
           <p>
  {years} years {months} months {weeks} weeks {finalDays} days
</p>

            <button >Show Result</button>
        </div>
        </>
    )
}