import { useState } from "react"           //state concept
function Msg(){
    const [show,setShow]=useState(true);
   
    return(
        <div>
            
            <button onClick={()=>setShow(!show)}>{show ?"hide text":"show Text"}</button>
            {show && <p>this is my message</p>}
        </div>
    )
}
export default Msg;



