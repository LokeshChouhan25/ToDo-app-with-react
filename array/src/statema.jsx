import './mycss.css'

import { useState } from "react";

export function App(){
    const [text,settext]=useState("");
    const [data,setdata]=useState("confidential data");
    const [show,setshow]=useState(true);
    const [user,setuser]=useState("");
    return(
        <>
    <input type="text"  placeholder='Enter any Message' onChange={e=>settext(e.target.value)}/>
    <h2>Befor String : {text}</h2>
    <h2>After Reverse : {text.split("").reverse().join("")}</h2>
    <h2>Total words : {text.trim()?text.trim().split(" ").length:0}</h2>
    <h2>Total Length : {text.trim().length}</h2>
    <div>
        <button onClick={()=>setshow(!show)}>{show?"Hide Data":"Show Data"}</button>
        <h2>{show?data:"*".repeat(data.length)}</h2>
    </div>
    <div>
        <h1>User input show hide data</h1>
        <input type="text" placeholder='Enter any text to hide' onChange={e=>setuser(e.target.value)} />
         <button onClick={()=>setshow(!show)}>{show?"Hide Data":"Show Data"}</button>
         <h2>{show?user:"*".repeat(user.length)}</h2>
    </div>
        </>

    )
}