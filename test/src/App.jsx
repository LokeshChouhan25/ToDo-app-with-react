import { useState } from 'react'
import './App.css'

function App() {
  const [color,setcolor]=useState("red");
  const data=[
    {name:"lokesh",city:"mandsaur"},
    {name:"lokesh",city:"mandsaur"},
    {name:"lokesh",city:"mandsaur"},
    {name:"lokesh",city:"mandsaur"},
    {name:"lokesh",city:"mandsaur"}

  ];
  const city=["Mandsaur","Neemuch","Bhopal","Indore","Ratlam"]
  const date=new Date().toDateString();
  const time=new Date().toLocaleTimeString();
  const num=[10,10,10,10];
  const doble=[...num].map(x=>x*2)
  const [num1,setnum1]=useState(0)
  const [num2,setnum2]=useState(0)
  const [result,setresult]=useState(0)
  return (
    <>
      <div style={{backgroundColor:color,padding:100}}>
        <button onClick={()=>setcolor("red")}>red</button>
        <button onClick={()=>setcolor("green")} >green</button>
        <button onClick={()=>setcolor("blue")}>blue</button>
      </div>
      <div>
        {city.map(data=>{
          <p>{data}</p>
        })}
       </div>
       <div>
        <h1>Date and Time</h1>
        <h1>{date}</h1>
        <h1>{time}</h1>
       </div>
       <div>
        <h1>dubble valu of number</h1>
        <h2>{doble}</h2>
       </div>
       <div>
        <input type="number" placeholder='Enter Any number' onChange={e=>setnum1(e.target.value)}/>
        <input type="number" placeholder='Enter Any number' onChange={e=>setnum2(e.target.value)}/>
        <button onClick={()=>setresult(Number(num1)+Number(num2))}>Sum of number</button>
        <button onClick={()=>setresult(num1-num2)}>difference</button>
        <button onClick={()=>setresult(num1*num2)}>product</button>
        <h1>{result}</h1>        
       </div>
        <div>
          <h1>display city</h1>
          <ul>
            {[...city].map(x=>(
              
                <li>{x}</li>
            )
            )}
          </ul>
        </div>
        <div>
          <ul>
            {[...data].map(x=>(
              <li>{x.name}</li>
            ))}
          </ul>
          <ul>
            {[...data].map(x=>(
              <li>{x.city}</li>
            ))}
          </ul>

        </div>
    </>
  )
}

export default App
