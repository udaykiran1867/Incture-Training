import { useState,useEffect } from "react";

function ThirdComp(){          //useeffect is used 
    const[count,setCount]=useState(0)
    useEffect(()=>{
        console.log("use effect called")
        console.log(`Count : ${count}`)
    },[count])
    function increment(){
        setCount(count+1)
    }
    return(
        <div>
            <h1>Third component:</h1>
            <h2>Count:{count}</h2>
            <button onClick={increment}>increment</button>
        </div>
    )
}
export default ThirdComp