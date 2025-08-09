import { useState,useMemo } from "react"

function FifthComp(){
    const[count,setCount]=useState(0);
    const[number,setNumber]=useState(10);
    function expfunc(num){
        console.log("expensive function called")
        for(let i=0;i<=100000;i++){
            return num*num
        }
    }
    const result=useMemo(()=>expfunc(number),[number]);

    return (
        <div>
            <h1>Fifth Component:</h1>
            <h2>Result:{result}</h2><br />
            <h3>Count:{count}</h3>
            <button onClick={()=>setCount(count+1)}>UpdateCount</button>
            <h3>Number:{number}</h3>
            <button onClick={()=>setNumber(number+5)}>Updatenumber</button>
        </div>
    )
}
export default FifthComp