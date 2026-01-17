import { useState } from "react";
export function App(){
    const [text,settext]=useState();

    const [cm,setcm]=useState(0);
    const [foot,setfoot]=useState(0);
    let c=foot*30.48;
    
       let inch=cm/2.54;
       let f=Math.floor(inch/12);
       let a=Math.round(inch%12);

    return(
        <>
        <textarea style={{textTransform:text}} name="" id="" rows="10" columns="110">

        </textarea>
        <button onClick={()=>settext("Uppercase")}>Uppercase</button>
        <button onClick={()=>settext("Lowercase")}>Lowercase</button>
        <button onClick={()=>settext("Capitalize")}>Capitalize</button>
        <div>
            <h1>cm to foot and inches</h1>
        <input type="number" onChange={e=>setcm(Number(e.target.value))} placeholder="Eneter Height In CM"/>
        <h1>{f} Foot {a} inch</h1>
        </div>
        <div>
            <h1>foot to cm</h1>
            <select onChange={e=>setfoot(Number(e.target.value))}>
                <option value="">1 foot</option>
                <option value="">2 foot</option>
                <option value="">3 foot</option>
                <option value="">4 foot</option>
                <option value="">5 foot</option>
                <option value="">6 foot</option>
                <option value="">7 foot</option>
                <option value="">8 foot</option>
                <option value="">9 foot</option>
                <option value="">10 foot</option>
                <option value="">11 foot</option>
            </select>
            <select onChange={e=>setfoot(Number(e.target.value))}>
                <option value="">1  inche</option>
                <option value="">2  inche</option>
                <option value="">3  inche</option>
                <option value="">4  inche</option>
                <option value="">5  inche</option>
                <option value="">6  inche</option>
                <option value="">7  inche</option>
                <option value="">8  inche</option>
                <option value="">9  inche</option>
                <option value="">10 inche</option>
                <option value="">11 inche</option>
            </select>
            <h2>{c}</h2>
        </div>
        </>
    )
}