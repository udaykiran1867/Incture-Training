import { useState } from "react"           //state concept
function Store(){
    const [data,setData]=useState(10);
    function updateData(){
        setData(20);
        alert(`Data : ${data}`);
    }
    console.log(".......")
    return(
        <div>
            <h2>data :{data}</h2>
            <button onClick={updateData}>updata data</button>
        </div>
    )
}
export default Store;