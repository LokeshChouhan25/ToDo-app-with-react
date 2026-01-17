// practical realeted to useEffect
import { useState,useEffect } from "react"
 const images=["apj.jpg","apj2.jpg","apj3.jpg","apj4.jpg","apj5.jpg"];
import "./api.css";

export function App(){
   // timer...............
    const [time,settime]=useState(new Date().toLocaleTimeString());
    useEffect(()=>{
      setInterval(()=>{settime(new Date().toLocaleTimeString())},1000)     
    },[]);
    // counter...............
    const [counter,setcounter]=useState(10);
    useEffect(()=>{
        if(counter===0) return;
      const x=setInterval(()=>{setcounter(x=>x-1)},1000)     
   return ()=>clearInterval(x)
 },[counter]);
 // time out log out
 let Id;
    const [activ,setactiv]=useState(true);
    useEffect(()=>{
      const x=setTimeout(()=>{setactiv(false)},5000)     
   return ()=>clearInterval(x)
 },[]);
 // set interval based on button tonggle
 const [run,setrun]=useState(false); 
 const [counter1,setcounter1]=useState(0); 
 useEffect(() => {
  if (!run) return;   

  const Id = setInterval(() => {
    setcounter1(c => c + 1);
  }, 1000);

  return () => clearInterval(Id);
}, [run]);
 // Auto log out after inactivity (mouse/keyevent)
 // time out log out
  
    const [useractiv,setuseractiv]=useState(true);
    useEffect(()=>{
      let timer;
      const reactive=()=>{
        clearTimeout(timer);
        setuseractiv(true);
        timer=setTimeout(()=>setuseractiv(false),5000)
      }
      window.addEventListener("mousemove",reactive);
      window.addEventListener("keydown",reactive);
      reactive();
      return()=>{
        window.removeEventListener("mousemove",reactive);
        window.removeEventListener("keydown",reactive);
      }
 },[]);
           const[index,setindex]=useState(0);
          useEffect(()=>{
              const id=setInterval(()=>{setindex(x=>(x+1)%images.length)},2000);
              return()=>clearInterval(id);
          },[]);
    return(
        <>
        <h2>Current Time Is : {time}</h2>
        <h2>Current Count Is : {counter}</h2>
        <h2>Current Count Is : {activ?"Wellcome To India":"Angrejo Bharat Chhodo"}</h2>
        <div>
          <h2>{counter1}</h2>
          <button onClick={()=>setrun(!run)}>{run?"Stop":"Start"}</button>
        </div>
        <div>
          <button onClick={()=>setuseractiv(!useractiv)}>{useractiv?"Active User":"LogOut"}</button>
        </div>
        <div>
          <h1>
  <img src={`images/${images[index]}`} alt="" />
</h1>

          
        </div>
        </>
    )
}