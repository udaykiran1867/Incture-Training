import {useState,useEffect} from "react";
import Fourth from "../Fouth";

function FourthComp(){
    const[count,setCount]=useState(0);
    const[theme, setTheme]=useState("light");
    useEffect(()=>{
        console.log("useeffect theme called");
       
        console.log(`theme:${theme}`)
    },[theme])
    useEffect(()=>{
        console.log("useeffect  count called");
        console.log(`count:${count}`)
        
    },[count])
    return(
        <div>
            <h1>component</h1>
            <h2>Count:{count}</h2>
            <button onClick={()=>setCount(count+1)}>increment</button>
            <h2>theme:{theme}</h2>
            <button onClick={()=>setTheme(theme==='light'?'dark':'light')}>change</button>
        </div>
    )
}
export default FourthComp