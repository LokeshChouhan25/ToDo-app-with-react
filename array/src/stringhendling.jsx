import { useState } from "react";
import './mycss.css'
export function App(){
    const [num1,setnum1]=useState()
    const [num2,setnum2]=useState()
    const [result,setresult]=useState()
    let x="1234567890";
    return(
        <>
        <div>
        <input type="number" placeholder="enter first number" onChange={e=>setnum1(e.target.value)}/>
        <input type="number" placeholder="enter first number" onChange={e=>setnum2(e.target.value)}/>
        <h2>{result}</h2>
        <button onClick={()=>setresult(Number(num1)+Number(num2))}>+</button>
        <button onClick={()=>setresult(num1-num2)}>-</button>
        <button onClick={()=>setresult(num1*num2)}>*</button>
        <button onClick={()=>setresult(num1/num2)}>/</button>
        </div>
        <div>
        <h2>{ "*".repeat(2)+x.slice(2,-2)+"*".repeat(2)}</h2>
        <h2>lokesh</h2>

        </div>
        </>
    )
} 