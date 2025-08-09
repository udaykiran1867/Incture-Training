import { useState } from "react"

// function FirstEvent(){                                       //using of onChange Event
//     const[text,setText]=useState('');
//     const handleClick= (event)=>{
//         setText(event.target.value)
//     }
//     return(
//         <div>
//             <h2>React Events:</h2>
//             {/* <button onClick={handleClick}>Click</button> */}
//             <input type="text" placeholder="enter text" onChange={handleClick}/>
//             <p>your Text:{text}</p>
//         </div>
//     )
// }
// export default  FirstEvent

// function FirstEvent(){                  // Form Submit Event
//     const[name,setName]=useState(' ');
//     function handleSubmit(){
//         alert(`Form Submitted by:${name}`)
        
//     }
//     return(
//         <div>
//             <form action={handleSubmit}>
//                 <h2>Enter Name:</h2>
//                 <input type="text" 
//                 onChange={(event)=>setName(event.target.value)}/>
//                 <br />
//             <button type="submit">Submit</button>
//             </form>
//         </div>
//     )
// }
// export default FirstEvent


// function FirstEvent(){             //handling the mouse Event

// const handleMouseEnter=()=>{
//     console.log("Mouse entered the box")
// }
// const handleMouseLeave=()=>{
//     console.log("mouse left the box")
// }


//     return (
//         <div onMouseEnter={handleMouseEnter}
//         onMouseLeave={handleMouseLeave}
//         style={{
//             width: "200px",
//             height: "200px",
//             backgroundColor:"green",
//             textAlign:"Center",
//             lineHeight:"200px"
//         }
//         }>
//              hover Over Me!
//         </div>
//     )
// }
// export default FirstEvent

// function FirstEvent(){                            //greet event on click
//     const greet=(name)=>{
//         alert(`Welcome to the World of KGF:${name}`)
//     }
//     return (
//         <div>
//                <button onClick={()=>greet("uday")}></button>
//         </div>
//     )
// }
// export default FirstEvent


// function FirstEvent(){                            //key board event using OnKeyDown
//     const handleKeyDown=(name)=>{
//         alert('Key pressed')
//     }
//     return (
//         <div>
//               <h2>Type SomeThing:</h2>
//               <input type="text" onKeyDown={handleKeyDown} />
//         </div>
//     )
// }
// export default FirstEvent

// function FirstEvent(){                            //key board event using OnKeyup
//     const handleKeyDown=(name)=>{
//         alert('Key pressed')
//     }
//     return (
//         <div>
//               <h2>Type SomeThing:</h2>
//               <input type="text" onKeyUp={handleKeyDown} />
//         </div>
//     )
// }
// export default FirstEvent

function FirstEvent(){                            //key board event using OnKeyup
    const handleKeyDown=(event)=>{
        if(event.key==="Enter")
        alert('Key pressed')
    }
    return (
        <div>
              <h2>Type SomeThing:</h2>
              <input type="text" onKeyDown={handleKeyDown} />
        </div>
    )
}
export default FirstEvent