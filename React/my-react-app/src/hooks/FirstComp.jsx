import { useState } from "react"

function FirstComp(){
    let [count,setCount]=useState(0)
   function increment(){
      setCount(count+3)
      console.log("component rerender")
    console.log(`count:${count}`)
   }
    return(
        <div>
                <h1>function component</h1>
                <h2>Count:{count}</h2>
                <button onClick={increment}>increment</button>
        </div>
    )
}
export default FirstComp;