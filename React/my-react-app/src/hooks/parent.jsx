import { useRef } from "react"
import child from "./child"

function parent(){
    let inputRef=useRef(null)
    function handleButton(){
     inputRef.current,style.color
    }
    return(
        <div>
            <h1>parent component</h1>
            <child />
            <button onClick={handleButton}>update</button>
        </div>
    )
}
export default parent