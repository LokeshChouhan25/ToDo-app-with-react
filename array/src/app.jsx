// import { useState } from 'preact/hooks'
// import preactLogo from './assets/preact.svg'
// import viteLogo from '/vite.svg'
// // import './app.css'
import './mycss.css'

import { useState } from "react";

// export function App() {
// const input=["keyboard", "Mouse","lightpen", "Scanner","JoyStick"];
//   const output=["LCD", "LED", "Monitor", "printer", "Plotter"];
//   return (
//     <>
//      <div className='abc'>
//     <h3>Input Devices</h3>
//     <ul>
//       {input.map((a)=>(<li>{a}</li>))}
//     </ul>
//   </div>

//   <div className='abc'>
//     <h3>Output Devices</h3>
//     <ul>
//       {output.map((b)=>(<li>{b}</li>))}
//     </ul>
//   </div>
//     </>
//   )
// }
// export function App(){
//   const empdata=[{id:101,ename:"Vijay Jain", city:"Mandsaur", salary:"123456879"},
//     {id:102,ename:"Pratik ratnawat", city:"indore", salary:"90,000"},
//     {id:103,ename:"lokesh chouhan", city:"ujjain", salary:"40,000"},
//     {id:104,ename:"Vinit Dhakad", city:"kota", salary:"60,000"}]
//     const students = [
//   {
//     student_id: 101,
//     name: "Rahul Sharma",
//     age: 16,
//     gender: "Male",
//     class: "10A",
//     marks: 85,
//     city: "Delhi"
//   },
//   {
//     student_id: 102,
//     name: "Ayesha Khan",
//     age: 17,
//     gender: "Female",
//     class: "9B",
//     marks: 78,
//     city: "Mumbai"
//   },
//   {
//     student_id: 103,
//     name: "Siddharth Verma",
//     age: 15,
//     gender: "Male",
//     class: "10B",
//     marks: 92,
//     city: "Jaipur"
//   },
//   {
//     student_id: 104,
//     name: "Neha Gupta",
//     age: 18,
//     gender: "Female",
//     class: "12A",
//     marks: 65,
//     city: "Lucknow"
//   },
//   {
//     student_id: 105,
//     name: "Amit Joshi",
//     age: 17,
//     gender: "Male",
//     class: "11A",
//     marks: 56,
//     city: "Delhi"
//   },
//   {
//     student_id: 106,
//     name: "Priya Mehta",
//     age: 16,
//     gender: "Female",
//     class: "9A",
//     marks: 88,
//     city: "Chennai"
//   },
//   {
//     student_id: 107,
//     name: "Vikram Singh",
//     age: 18,
//     gender: "Male",
//     class: "12B",
//     marks: 73,
//     city: "Kolkata"
//   },
//   {
//     student_id: 108,
//     name: "Anjali Desai",
//     age: 15,
//     gender: "Female",
//     class: "8A",
//     marks: 95,
//     city: "Pune"
//   },
//   {
//     student_id: 109,
//     name: "Rohit Malhotra",
//     age: 17,
//     gender: "Male",
//     class: "10A",
//     marks: 60,
//     city: "Delhi"
//   },
//   {
//     student_id: 110,
//     name: "Sara Ali",
//     age: 16,
//     gender: "Female",
//     class: "9B",
//     marks: 82,
//     city: "Hyderabad"
//   },
//   {
//     student_id: 111,
//     name: "Arjun Nair",
//     age: 18,
//     gender: "Male",
//     class: "11B",
//     marks: 75,
//     city: "Bengaluru"
//   },
//   {
//     student_id: 112,
//     name: "Pooja Singh",
//     age: 14,
//     gender: "Female",
//     class: "8C",
//     marks: 69,
//     city: "Jaipur"
//   },
//   {
//     student_id: 113,
//     name: "Karan Patel",
//     age: 16,
//     gender: "Male",
//     class: "11B",
//     marks: 90,
//     city: "Ahmedabad"
//   },
//   {
//     student_id: 114,
//     name: "Tanya Roy",
//     age: 17,
//     gender: "Female",
//     class: "11A",
//     marks: 55,
//     city: "Delhi"
//   },
//   {
//     student_id: 115,
//     name: "Nitin Rao",
//     age: 15,
//     gender: "Male",
//     class: "9B",
//     marks: 77,
//     city: "Chandigarh"
//   }
// ];
// const a=[1,52,4,25,25,46,24,8,95,851,44];
// const x=[...a].sort((a,b)=>a-b); //ascending order [...x] sprat operater
// const sum=[...a].reduce((a,b)=>a+b);
// const even=x.filter((y)=>y%2===0);
// const esum=[...even].reduce((a,b)=>a+b);
// const odd=x.filter((y)=>y%2===1);
// const osum=[...odd].reduce((a,b)=>a+b);
// const data=[{id:101,ename:"Vijay Jain", city:"Mandsaur", salary:20000},
//     {id:102,ename:"Pratik ratnawat", city:"indore", salary:90000},
//     {id:103,ename:"lokesh chouhan", city:"ujjain", salary:40000},
//     {id:104,ename:"ayush mali", city:"kota", salary:60000},
//     {id:104,ename:"Rohit Sharma", city:"kota", salary:60000},
//     {id:104,ename:"Kamlesh shrimal", city:"kota", salary:60000},
//     {id:104,ename:"Pankesh gujjar", city:"kota", salary:60000},
//     {id:104,ename:"Ankit shrma", city:"kota", salary:60000}
//   ];
//     // const xyz=[...data].sort((a,b)=>a.salary-b-salary);
//     const slsum=[...data].reduce((a,b)=>a+b.salary,0);
//     const filter=[...data].filter(a=>a.salary <=45000)
// return(
//   <>
//   <div>
//     <table border="1px" align='center' cellPadding="5px" cellSpacing="0px"> 
//       <tr>
//         <th>Employee id</th>
//         <th>Employee Name</th>
//         <th>Employee City</th>
//         <th>Employee Salary</th>
//       </tr>
      
//         {
//           empdata.map(emp=>(
//             <tr>
//               <td>{emp.id}</td>
//               <td>{emp.ename}</td>
//               <td>{emp.city}</td>
//               <td>{emp.salary}</td>
//             </tr>
//           ))
//         }
//     </table>
//   </div>
 
//  <div>
//   <table  border="1px" align='center' id='tab' cellPadding="5px" cellSpacing="0px"> 
//       <tr bgcolor='blue' color='white'>
//         <th>Student id</th>
//         <th>Student Name</th>
//         <th>Student Age</th>
//         <th>Student Gender</th>
//         <th>Student Class</th>
//         <th>Student Marks</th>
//         <th>Student City</th>
        
//       </tr>
      
//         {
//           students.map(students=>(
//             <tr>
//               <td>{students.student_id}</td>
//               <td>{students.name}</td>
//               <td>{students.age}</td>
//               <td>{students.gender}</td>
//               <td>{students.class}</td>
//               <td>{students.marks}</td>
//               <td>{students.city}</td>
//             </tr>
//           ))
//         }
//         </table>
//  </div> 
//  <div className='num'>
//   <h1>All Number</h1>
//         {x.map(b=>(<p>{b}</p>))}
//         <br />
//         <h4>Sum : {sum}</h4>
//         <h4>Average : {parseInt(sum/a.length)}</h4>
//         <h4>Count : {a.length}</h4>
//   <h1>Even Number</h1>
//         {even.map(b=>(<p>{b}</p>))}
//         <br />
//         <h4>Sum : {esum}</h4>
//         <h4>Average : {esum/a.length}</h4>
//         <h4>Count : {even.length}</h4>
//   <h1>odd Number</h1>
//         {odd.map(b=>(<p>{b}</p>))}
//         <br />
//         <h4>Sum : {osum}</h4>
//         <h4>Average : {osum/a.length}</h4>
//         <h4>Count : {odd.length}</h4>
//  </div>
//  <h1>{parseInt(slsum)}</h1>
// <table>
//   <tr>
//     <th>id</th>
//     <th>name</th>
//     <th>city</th>
//     <th>salay</th>
//   </tr>
//   {filter.map(data=>
//     <tr>
//       <td>{data.id}</td>
//       <td>{data.ename}</td>
//       <td>{data.city}</td>
//       <td>{data.salary}</td>
//     </tr>
//   )}
// </table>
//  <div className="card">
//   {data.map(data=>
//    <div className='idcard'>
//     <div className="pro"></div>
//     <table>
//       <tr><td>ID : </td><td>{data.id}</td></tr>
//       <tr><td>Name : </td><td>{data.ename}</td></tr>
//       <tr><td>City : </td><td>{data.city}</td></tr>
//       <tr><td>Salary : </td><td>{data.salary}</td></tr>
//     </table>
//    </div>
//   )}
//  </div>
//   </>
// );
// }
// 1.. useatet......................................................................... 
// export function App()
// {
//   const [count,setCount]=useState(0);
//   const [name,setname]=useState("");
//   const [x,setx]=useState(0);
//   const [y,sety]=useState(0);
//   const [a,seta]=useState(0);

//   return(
//     <>
//     <div>
//       <h1>{count}</h1>
//       <button onClick={()=>setCount(count+1)}>+</button>
//       <button onClick={()=>setCount(count-1)}>-</button>
//     </div>
//     <div>
//     <input type="text" placeholder="Enter your name" value={name} onChange={(e)=>setname(e.target.value)} />
//     <h1>You Type Your Name : <span style={{color:'brown'}}>{name}</span></h1>
//     </div>
//     <div>
//       <input type="text" placeholder='enter first number' onChange={e=>setx(e.target.value)} />
//       <input type="text" placeholder='enter second number' onChange={e=>sety(e.target.value)} />
//       <h2>The sum is  : {Number(x)+Number(y)}</h2>
//       <h2>The substraction is  : {x-y}</h2>
//       <h2>The multipliction is  : {x*y}</h2>
//       <h2>The division is  : {x/y}</h2>
//       <h2>The first number squre is  : {x*x}</h2>
//       {/* <h2>The second number squre is  : {y*y}</h2> */}
//       <h2>The qube   is  : {x*x*x}</h2>
//       <h2>The squert root   is  : {Math.sqrt(x)}</h2>
//       <h2>The qube root   is  : {Math.cbrt(x)}</h2>
      
//     </div>
//     <div>
//       <input type="text" placeholder='enter  number' onChange={e=>seta(e.target.value)} />
//       <h2>{a%2==0?"Even" : "odd"}</h2>
//     </div>
//     </>
//   );
// }
// 2.. useatet......................................................................... 
// export function App(){
//   const [color,setcolor]=useState("blue");
//   const [show,setshow]=useState(true);
//   const [dark,setdark]=useState(true);
//   const [msg,setmsg]=useState(true);
//   const [size,setsize]=useState(16);
//   const [city ,setcity]=useState("Select Now")
//   const [num,setnum]=useState(0);
//   let y="",i;
//   const randomnumber=()=>{
//     for(i=1;i<=6;i++){
//       y=y+Math.floor(Math.random()*10)
//     }
//     setnum(y);
//   }

//   return(
//     // 2.1 background color change
//     <>
//     <div style={{backgroundColor:color, padding:"100px"}}>
// <button onClick={()=>setcolor("red")} >red</button>
// <button onClick={()=>setcolor("green")}>green</button>
// <button onClick={()=>setcolor("yellow")}>yellow</button>
// <button onClick={()=>setcolor("purple")}>purple</button>
// <button onClick={()=>setcolor("black")}>black</button>
// <button onClick={()=>setcolor("pink")}>pink</button>
// <button onClick={()=>setcolor("orange")}>orange</button>
// <button onClick={()=>setcolor("brown")}>brown</button>
//     </div>
//     <div>
//       <input type={show?"text":"password"} placeholder='Enter Your Password'  />
//       <button onClick={()=>setshow(!show)}>{show?"Hide":"Show"}</button>
//     </div>
//     <div style={{backgroundColor:dark?"black":"lightgray",padding:"100px"}}>
//       <h1 style={{color:dark?"red":"Black"}}>Echo Education Point</h1>
//       <p style={{color:dark?"yellow":"blue"}}>Spacial For BAC MCA</p>
//       <button onClick={()=>setdark(!dark)}>{dark?"Light":"Dark"}</button>
//     </div>
    
//     <div>
//       <button onClick={()=>setmsg(!msg)}>{msg?"Show Messege":"hide messege"}</button>

//       <h1 style={{display:msg?"none":"block" }}>welcome to echo education point</h1>
//     </div>
//     <div>
//       <p style={{fontSize:size}}>Hello dear... i am lokesh chouhan nice to meet you</p>
//     <p>Current Font Size : {size} </p>
//     <button onClick={()=>setsize(size+2)}>+</button>
//     <button onClick={()=>setsize(size-2)}>-</button>
//       </div>
//       <div>
//         <select onChange={e=>setcity(e.target.value)}>
//           <option>Select City</option>
//           <option>Mandsaur</option>
//           <option>Neemuch</option>
//           <option>Ratlam</option>
//           <option>indore</option>
//           <option>Bhopal</option>
//           <option>Ujjain</option>
//         </select>
//         <h1>Your City is :{city}</h1>
//       </div>
//       <div>
//         <h1>Random Number : {num}</h1>
//     <button onClick={randomnumber}>Ganerate Number</button>
//       </div>
//     </>
//   );
// }
// 3. captcha .............................................................................
// export function App(){
//   const [cap,setcap]=useState("");
//   const ganeratecaptcha=(type)=>{
//     const a="1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*";
//     let x;
//     switch(type)
//     {
//       case 1:
//         x=a.substring(0,10)
//         break
//       case 2:
//         x=a.substring(10,36)
//         break
//       case 3:
//         x=a.substring(36,62)
//         break
//       case 4:
//         x=a.substring(0,a.length-1)
//         break
//       case 5:
//         x=a.substring(0,10)+a.substring(36,62)
//         break
//       case 6:
//         x=a.substring(0,36)
//         break
      
//     }
// let z="";
// let i;
// for(i=1;i<=6;i++){
//   z=z+x.charAt(Math.floor(Math.random()*x.length));
// }
// setcap(z);
//  }
//   return(
// <div>
//   <button onClick={()=>ganeratecaptcha(1)}>only Number</button>
//   <button onClick={()=>ganeratecaptcha(2)}>only Uppercase</button>
//   <button onClick={()=>ganeratecaptcha(3)}>only Lowercase</button>
//   <button onClick={()=>ganeratecaptcha(4)}>Mixed captcha</button>
//   <button onClick={()=>ganeratecaptcha(5)}>Lower + Numeric</button>
//   <button onClick={()=>ganeratecaptcha(6)}>Upper + Numeric</button>
//   <h1>{cap || "Click Any Button"}</h1>
// </div>
//   );
// }
// 4. condition rendring.......................................................................
export function App(){
  const [x,setx]=useState(0)
  const [color,setcolor]=useState("#000000");
  const randomcolor=()=>{
    const x="1234567890ABCDEF";
    let y="",i,z;
    for(i=1;i<=6;i++){
     y=y+x.charAt(Math.floor(Math.random()*x.length));
    }
    z="#"+y;
    setcolor(z);
  }
  const [num,setnum]=useState(0)
  const ganeraterandonmnumber=()=>
  {
    let a=Math.floor(Math.random()*10000)

    setnum(a);
  }
  return(
    <>
<div>
  <input type="number" placeholder='Enter Any Number'  onChange={e=>setx(e.target.value)}/>
  <h1>{x && ((x%2==0)?"Even Number":"Odd Number") || "Enter Any Number"}</h1>
</div>
<div style={{backgroundColor:color, padding:100}}>
  <h1>{color}</h1>
   <button onClick={()=>randomcolor()}> ganerate color</button>

</div>
<div>
  <h1>{num}</h1>
  <button>Ganerate even Number</button>
  <button>Ganerate odd Number</button>
  <button>Ganerate Any Number</button>
</div>
</>
  )
}