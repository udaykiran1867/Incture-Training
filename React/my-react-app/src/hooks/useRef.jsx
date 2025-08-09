import { useRef } from "react";
function Sixth(){
    const inputRef=useRef();
    function focus(){
        inputRef.current.focus();
        inputRef.current.style.color="red"
    }
  return (  <div>
        <h1>Sixth component:</h1>
        <input ref={inputRef} type="text" /><br />
        <button onClick={focus}>Focus Input</button>
    </div>
  )
}

export default Sixth;